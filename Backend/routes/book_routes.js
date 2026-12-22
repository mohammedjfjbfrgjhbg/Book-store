import express from "express";
import {
  getAllBooks,
  getBookById,
  addBook,
  updateBook,
  deleteBook,
} from "../controllers/book_controller.js";

const router = express.Router();

// Route: /api/books
router.route("/").get(getAllBooks).post(addBook);

// Route: /api/books/:id
router.route("/:id").get(getBookById).put(updateBook).delete(deleteBook);

export default router;
