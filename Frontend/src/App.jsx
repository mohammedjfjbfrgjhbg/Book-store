import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import {
  getBooks,
  createBook,
  updateBook,
  deleteBookById,
} from "./services/bookService";
import { getStoredUser, logoutUser } from "./services/authService";

import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import BooksPage from "./pages/BooksPage";
import BookDetailsPage from "./pages/BookDetailsPage";
import EditBookPage from "./pages/EditBookPage";
import ContactPage from "./pages/ContactPage";
import LoginPage from "./pages/LoginPage";
import ErrorPage from "./pages/ErrorPage";

import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(() => getStoredUser());

  useEffect(() => {
    if (!user) return;

    const controller = new AbortController();

    async function loadBooks() {
      try {
        setLoading(true);
        setError(null);
        const data = await getBooks(controller.signal);
        if (!controller.signal.aborted) {
          setBooks(data);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError("Impossible de charger les livres.");
          console.error(err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadBooks();
    return () => controller.abort();
  }, [user]);

  function handleLogout() {
    logoutUser();
    setUser(null);
    setBooks([]);
  }

  async function addBook(book) {
    const savedBook = await createBook(book);
    setBooks((previousBooks) => [...previousBooks, savedBook]);
  }

  async function editBook(id, updatedData) {
    const updatedBook = await updateBook(id, updatedData);
    setBooks((previousBooks) =>
      previousBooks.map((book) => (book._id === id ? updatedBook : book)),
    );
  }

  async function deleteBook(id) {
    await deleteBookById(id);
    setBooks((previousBooks) =>
      previousBooks.filter((book) => book._id !== id),
    );
  }

  return (
    <>
      {user && <Navbar user={user} onLogout={handleLogout} />}
      <main className="container">
        <Routes>
          <Route
            path="/login"
            element={
              user ? (
                <Navigate to="/" replace />
              ) : (
                <LoginPage onAuthSuccess={setUser} />
              )
            }
          />
          <Route
            path="/"
            element={
              user ? (
                <HomePage totalBooks={loading || error ? 0 : books.length} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/books"
            element={
              !user ? (
                <Navigate to="/login" replace />
              ) : loading ? (
                <p className="loading">Chargement des livres...</p>
              ) : error ? (
                <p className="error">{error}</p>
              ) : (
                <BooksPage
                  books={books}
                  onAdd={addBook}
                  onDelete={deleteBook}
                />
              )
            }
          />
          <Route
            path="/books/:id"
            element={
              user ? <BookDetailsPage /> : <Navigate to="/login" replace />
            }
          />
          <Route
            path="/books/:id/edit"
            element={
              user ? (
                <EditBookPage onUpdate={editBook} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/contact"
            element={user ? <ContactPage /> : <Navigate to="/login" replace />}
          />
          <Route
            path="*"
            element={user ? <ErrorPage /> : <Navigate to="/login" replace />}
          />
        </Routes>
      </main>
    </>
  );
}

export default App;
