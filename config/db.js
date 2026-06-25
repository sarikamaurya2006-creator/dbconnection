const mongoose = require("mongoose");

const connectDb = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/mern-admin");
        console.log("Database Connected");
    } catch (error) {
        console.error("Database Connection Failed:", error.message);
    }
};

module.exports = connectDb;