import pool from "../config/db.js";

// Add 2 hours to the selected booking time
const getEndTime = (time) => {
    const [hours, minutes] = time.split(":").map(Number);

    const totalMinutes = hours * 60 + minutes + 120;

    if (totalMinutes >= 24 * 60) {
        return null;
    }

    const endHours = Math.floor(totalMinutes / 60);
    const endMinutes = totalMinutes % 60;

    return `${String(endHours).padStart(2, "0")}:${String(endMinutes).padStart(2, "0")}:00`;
};

// Check whether a date is a valid calendar date
const isValidDate = (date) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "")) {
        return false;
    }

    const [year, month, day] = date.split("-").map(Number);

    const parsed = new Date(Date.UTC(year, month - 1, day));

    return (
        parsed.getUTCFullYear() === year &&
        parsed.getUTCMonth() === month - 1 &&
        parsed.getUTCDate() === day
    );
};

// Check table availability
export const checkAvailability = async (req, res) => {
    try {
        const { date, time, guests } = req.query;
        console.log("Received booking data:", {
    date,
    time,
    guests
});

        const guestCount = Number(guests);

        if (
            !isValidDate(date) ||
            !/^([01]\d|2[0-3]):[0-5]\d$/.test(time || "") ||
            !Number.isInteger(guestCount) ||
            guestCount < 1 ||
            guestCount > 20
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid date, time and guest count."
            });
        }

        const endTime = getEndTime(time);

        if (!endTime) {
            return res.status(400).json({
                success: false,
                message: "Bookings must finish before midnight."
            });
        }

        const [tables] = await pool.query(
            `SELECT rt.id, rt.table_number, rt.capacity
             FROM restaurant_tables rt
             WHERE rt.is_active = TRUE
             AND rt.capacity >= ?
             AND NOT EXISTS (
                 SELECT 1
                 FROM reservations r
                 WHERE r.table_id = rt.id
                 AND r.reservation_date = ?
                 AND r.status IN ('pending', 'confirmed')
                 AND r.reservation_time < ?
                 AND r.end_time > ?
             )
             ORDER BY rt.capacity ASC`,
            [guestCount, date, endTime, time]
        );

        return res.json({
            success: true,
            available: tables.length > 0,
            tables
        });

    } catch (error) {
        console.error("Availability error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to check availability."
        });
    }
};


// Create a reservation
export const createReservation = async (req, res) => {
    const {
        name,
        email,
        phone,
        date,
        time,
        guests
    } = req.body;

    const guestCount = Number(guests);

    if (
        !name?.trim() ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "") ||
        !/^[0-9+\-\s()]{7,20}$/.test(phone || "") ||
        !isValidDate(date) ||
        !/^([01]\d|2[0-3]):[0-5]\d$/.test(time || "") ||
        !Number.isInteger(guestCount) ||
        guestCount < 1 ||
        guestCount > 20
    ) {
        return res.status(400).json({
            success: false,
            message: "Please enter valid booking details."
        });
    }

    const endTime = getEndTime(time);

    if (!endTime) {
        return res.status(400).json({
            success: false,
            message: "Bookings must finish before midnight."
        });
    }

    let connection;

    try {
        connection = await pool.getConnection();
        await connection.beginTransaction();

        // Lock candidate tables while choosing one
        const [tables] = await connection.query(
            `SELECT id, capacity
             FROM restaurant_tables
             WHERE is_active = TRUE AND capacity >= ?
             ORDER BY capacity ASC, id ASC
             FOR UPDATE`,
            [guestCount]
        );

        let selectedTable = null;

        for (const table of tables) {
            const [conflicts] = await connection.query(
                `SELECT id
                 FROM reservations
                 WHERE table_id = ?
                 AND reservation_date = ?
                 AND status IN ('pending', 'confirmed')
                 AND reservation_time < ?
                 AND end_time > ?
                 LIMIT 1`,
                [table.id, date, endTime, time]
            );

            if (conflicts.length === 0) {
                selectedTable = table;
                break;
            }
        }

        if (!selectedTable) {
            await connection.rollback();

            return res.status(409).json({
                success: false,
                message: "Sorry, no tables are available for this date and time."
            });
        }

        const [result] = await connection.query(
    `INSERT INTO reservations
     (table_id, customer_name, email, phone, guests,
      reservation_date, reservation_time, end_time)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
        selectedTable.id,
        name.trim(),
        email.trim(),
        phone.trim(),
        guestCount,
        date,
        time,
        endTime
    ]
);


console.log("INSERT RESULT:", result);
console.log("NEW BOOKING ID:", result.insertId);

await connection.commit();



        await connection.commit();

        return res.status(201).json({
            success: true,
            message: "Your reservation has been submitted successfully!",
            bookingId: result.insertId,
            tableCapacity: selectedTable.capacity,
            status: "pending"
        });

    } catch (error) {
    console.error("BOOKING FETCH ERROR:", error);
    console.error("API URL:", API_URL);

    alert("Unable to connect to the server. Please check the console.");

        console.error("Booking error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to create your reservation."
        });

    } finally {
        if (connection) connection.release();
    }
};