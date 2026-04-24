const express = require("express");
const router = express.Router();
const { books } = require("../data/db");

// GET all books
router.get("/", (req, res) => {
  res.json(books);
});

// GET single book
router.get("/:id", (req, res) => {
  const book = books.find(b => b.id == req.params.id);
  res.json(book || { message: "Book not found" });
});

// POST new book
router.post("/", (req, res) => {
  const newBook = {
    id: books.length + 1,
    title: req.body.title,
    authorId: req.body.authorId
  };
  books.push(newBook);
  res.json(newBook);
});

// DELETE book
router.delete("/:id", (req, res) => {
  const index = books.findIndex(b => b.id == req.params.id);
  if (index !== -1) {
    books.splice(index, 1);
    res.json({ message: "Deleted successfully" });
  } else {
    res.json({ message: "Book not found" });
  }
});

module.exports = router;