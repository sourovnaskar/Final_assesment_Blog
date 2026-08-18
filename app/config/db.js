require("dotenv").config();
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Database connected Successfully");
  } catch (error) {
    console.log(`Database is not connected : ${error.message}`);
  }
};
module.exports = connectDB;
