const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");



const controller = require("../controllers/bookController");

// Routes
router.post("/", auth, controller.createBook);
router.get("/", controller.getBooks);
router.get("/:id", controller.getBook);

router.post("/:id/borrow", auth, controller.borrowBook);
router.post("/:id/return", auth, controller.returnBook);

// router.post("/book/:id/borrow", auth, borrowBook);

module.exports = router;