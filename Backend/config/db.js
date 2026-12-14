
import mysql from "mysql2/promise";

const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "eat_dine_db",
    port: 3306,
    waitForConnections: true,
    connectionLimit: 10
});

export default pool;
