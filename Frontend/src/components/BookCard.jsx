import { useState } from "react";
import { Link } from "react-router-dom";

export default function BookCard({ book, onDelete }) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState(null);

  async function handleDelete() {
    if (!window.confirm("Supprimer ce livre ?")) {
      return;
    }

    try {
      setDeleting(true);
      setError(null);
      await onDelete(book._id);
    } catch {
      setError("Impossible de supprimer le livre.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p>Auteur : {book.author}</p>
      <p>Prix : {book.price} DH</p>

      {error && <p className="error">{error}</p>}

      <Link className="details-link" to={`/books/${book._id}`}>
        Voir les détails
      </Link>

      <Link to={`/books/${book._id}/edit`}>Modifier</Link>

      <button className="danger" disabled={deleting} onClick={handleDelete}>
        {deleting ? "Suppression..." : "Supprimer"}
      </button>
    </div>
  );
}
