// import required frameworks
const express = require("express"); //import express
const dotenv = require("dotenv"); // import dotenv for environment variables
const connectDB = require("./config/db"); //import database connection 

// initialize or create the frameworks

//load env variables
dotenv.config();
// create express app
const app = express();
//connect to mongoDB
connectDB();

// CREATE MIDDLEWARE TO ACCEPT JSON DATA
app.use(express.json());

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Library API is now running");
});

// ✅ ADD AUTH ROUTES (JWT + bcrypt)
app.use("/api/auth", require("./routes/authRoutes"));

//  CONNECT ALL THE ROUTES
app.use("/authors", require("./routes/authorRoutes"));
app.use("/books", require("./routes/bookRoutes"));
app.use("/students", require("./routes/studentRoutes"));
app.use("/attendants", require("./routes/attendantRoutes"));

// SET PORT
const PORT = process.env.PORT || 5000;

// START A SERVER
app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});