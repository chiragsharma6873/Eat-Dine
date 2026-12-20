
import pool from "../config/db.js";

// 1. Submit a customer review
export const createReview = async (req, res) => {
    try {
      const {
    customer_name,
    email,
    table_number,
    food_rating,
    service_rating,
    overall_rating,
    comment
} = req.body || {};

        // Validate customer name
        if (!customer_name || !customer_name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Customer name is required."
            });
        }

        // Validate ratings
        const ratings = [
            food_rating,
            service_rating,
            overall_rating
        ];

        const validRatings = ratings.every(
            rating =>
                Number.isInteger(Number(rating)) &&
                Number(rating) >= 1 &&
                Number(rating) <= 5
        );

        if (!validRatings) {
            return res.status(400).json({
                success: false,
                message: "All ratings must be between 1 and 5."
            });
        }

        // Insert review into MySQL
        const [result] = await pool.query(
            `INSERT INTO reviews
            (
                customer_name,
                email,
                table_number,
                food_rating,
                service_rating,
                overall_rating,
                comment
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                customer_name.trim(),
                email || null,
                table_number || null,
                Number(food_rating),
                Number(service_rating),
                Number(overall_rating),
                comment?.trim() || null
            ]
        );

        return res.status(201).json({
            success: true,
            message: "Thank you! Your review has been submitted successfully.",
            reviewId: result.insertId
        });

    } catch (error) {
        console.error("Create Review Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to submit review. Please try again."
        });
    }
};


// 2. Get approved reviews (Public)
export const getApprovedReviews = async (req, res) => {
    try {
        const [reviews] = await pool.query(
            `SELECT
                id,
                customer_name,
                food_rating,
                service_rating,
                overall_rating,
                comment,
                created_at
            FROM reviews
            WHERE status = 'approved'
            ORDER BY created_at DESC`
        );

        return res.status(200).json({
            success: true,
            reviews
        });

    } catch (error) {
        console.error("Get Reviews Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch reviews."
        });
    }
};


// 3. Get all reviews (Admin)
export const getAllReviews = async (req, res) => {
    try {
        const [reviews] = await pool.query(
            `SELECT * FROM reviews
            ORDER BY created_at DESC`
        );

        return res.status(200).json({
            success: true,
            reviews
        });

    } catch (error) {
        console.error("Get All Reviews Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch all reviews."
        });
    }
};


// 4. Approve or reject a review (Admin)
export const updateReviewStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!Number.isInteger(Number(id)) || Number(id) < 1) {
            return res.status(400).json({
                success: false,
                message: "Invalid review ID."
            });
        }

        if (!["approved", "rejected"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Status must be approved or rejected."
            });
        }

        const [result] = await pool.query(
            `UPDATE reviews
            SET status = ?
            WHERE id = ?`,
            [status, Number(id)]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Review not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: `Review ${status} successfully.`
        });

    } catch (error) {
        console.error("Update Review Status Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update review status."
        });
    }
};
