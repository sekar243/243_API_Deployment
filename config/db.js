
const db = require("../models");

const connectDatabase = async () => {
    try {
        await db.sequelize.authenticate();
        console.log("Database PostgreSQL berhasil terhubung!");
    } catch (error) {
        console.error("Koneksi database gagal:", error);
        throw error;
    }
};

module.exports = connectDatabase;
