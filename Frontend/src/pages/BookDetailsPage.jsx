import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getBookById } from "../services/bookService";

export default function BookDetailsPage() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadBook() {
      try {
        setLoading(true);
        setError(null);
        setBook(null);

        const data = await getBookById(id, controller.signal);

        if (!controller.signal.aborted) {
          setBook(data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          if (error.response?.status === 404) {
            setError("Livre introuvable.");
          } else {
            setError("Impossible de charger le livre.");
          }
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadBook();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <p className="loading">Chargement...</p>;
  }

  if (error) {
    return (
      <div>
        <p className="error">{error}</p>
        <Link to="/books">Retour</Link>
      </div>
    );
  }

  if (!book) {
    return <p>Livre introuvable.</p>;
  }

  return (
    <div className="book-details">
      <h1>{book.title}</h1>
      <p>Auteur : {book.author}</p>
      <p>Prix : {book.price} DH</p>
      <Link to="/books">Retour au catalogue</Link>
    </div>
  );
}
