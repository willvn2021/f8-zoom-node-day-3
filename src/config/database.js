const mysql = require("mysql2/promise");

const dbConfig = {
    host: "localhost",
    user: "root",
    password: "root",
    database: "expressjs_dev",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
};

const pool = mysql.createPool(dbConfig);

//Kiểm tra kết nối
const testConnection = async () => {
    try {
        const connection = await pool.getConnection();
        console.log("Kết nối Db thành công!");
        connection.release();
    } catch (error) {
        console.error("Database connection failed:", error.message);
    }
};

module.exports = {
    pool,
    testConnection,
};
