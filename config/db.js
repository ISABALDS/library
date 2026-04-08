// Import mongoose (used to connect MongoDB)
const mongoose = require("mongoose");

// Function to connect to database
const connectDB = async () => {
  try {
    // Connect using URI from .env
    await mongoose.connect(process.env.MONGO_URI);

    // If successful
    console.log("MongoDB Connected");
  } catch (error) {
    // If error
    console.error(error);
    process.exit(1); // stop app
  }
};

// Export function
module.exports = connectDB;