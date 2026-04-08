const mongoose = require("mongoose");

// Define schema (structure)
const authorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // required
    bio: String, // optional
  },
  { timestamps: true } // adds createdAt
);

module.exports = mongoose.model("Author", authorSchema);