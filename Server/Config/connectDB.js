const mongoose = require("mongoose");
const MONGO_URI = "mongodb://localhost:27017/mystore";

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB Connected");
  } catch (err) {
    console.error(err.message);
  }
};

module.exports = connectDB;
