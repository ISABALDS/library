const Book = require("../models/Book");

// Create book
exports.createBook = async (req, res) => {
  const book = await Book.create(req.body);
  res.json(book);
};

// Get all books
exports.getBooks = async (req, res) => {
  const books = await Book.find().populate("authors");
  res.json(books);
};

// Get one book (with populate)
exports.getBook = async (req, res) => {
  const book = await Book.findById(req.params.id)
    .populate("authors")
    .populate("borrowedBy")
    .populate("issuedBy");

  res.json(book);
};

// Borrow book
exports.borrowBook = async (req, res) => {
  const { studentId, attendantId, returnDate } = req.body;

  const book = await Book.findById(req.params.id);

  if (!book) return res.status(404).json({ message: "Book not found" });

  if (book.status === "OUT") {
    return res.status(400).json({ message: "Already borrowed" });
  }

  book.status = "OUT";
  book.borrowedBy = studentId;
  book.issuedBy = attendantId;
  book.returnDate = returnDate;

  await book.save();

  res.json(book);
};

// Return book
exports.returnBook = async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book) return res.status(404).json({ message: "Book not found" });

  if (book.status === "IN") {
    return res.status(400).json({ message: "Already returned" });
  }

  book.status = "IN";
  book.borrowedBy = null;
  book.issuedBy = null;
  book.returnDate = null;

  await book.save();

  res.json(book);
};