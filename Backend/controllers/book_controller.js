import Book from "../models/Book.js";

// 1. Jib ga3 l-ktouba (GET)
export async function getAllBooks(req, resp) {
  try {
    const books = await Book.find();
    resp.json(books);
  } catch (error) {
    resp.status(500).json({ message: "Erreur interne du serveur" });
  }
}

// 2. Jib ktab wa7ed b l-ID dyalo (GET /:id)
export async function getBookById(req, resp) {
  try {
    const id = req.params.id;
    const book = await Book.findById(id);

    if (!book) {
      return resp.status(404).json({
        message: "Livre introuvable",
      });
    }
    resp.json(book);
  } catch (error) {
    resp.status(400).json({
      message: "Identifiant invalide",
    });
  }
}

// 3. Zid ktab jdid (POST)
export async function addBook(req, resp) {
  try {
    const book = await Book.create(req.body);
    resp.status(201).json(book);
  } catch (error) {
    if (error.name === "ValidationError") {
      return resp.status(400).json({
        message: error.message,
      });
    }
    resp.status(500).json({
      message: "Erreur interne du serveur",
    });
  }
}

// 4. Modifier ktab (PUT /:id)
export async function updateBook(req, resp) {
  try {
    const id = req.params.id;
    const data = req.body;

    const book = await Book.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });

    if (book) {
      resp.json(book);
    } else {
      resp.status(404).json({
        message: "Livre introuvable",
      });
    }
  } catch (error) {
    resp.status(400).json({
      message: error.message,
    });
  }
}

// 5. Supprimer ktab (DELETE /:id)
export async function deleteBook(req, resp) {
  try {
    const id = req.params.id;
    await Book.findByIdAndDelete(id);
    resp.json({
      message: "Livre bien supprime",
    });
  } catch (error) {
    resp.status(400).json({
      message: "Identifiant invalide",
    });
  }
}
