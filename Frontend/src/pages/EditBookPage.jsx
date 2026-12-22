import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getBookById } from "../services/bookService";

export default function EditBookPage({ onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadBook() {
      try {
        setLoading(true);
        setError(null);
        const data = await getBookById(id, controller.signal);
        if (!controller.signal.aborted) {
          setTitle(data.title);
          setAuthor(data.author);
          setPrice(String(data.price));
        }
      } catch {
        if (!controller.signal.aborted) {
          setError("Impossible de charger le livre.");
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

  async function handleSubmit(event) {
    event.preventDefault();

    if (
      title.trim() === "" ||
      author.trim() === "" ||
      !Number.isFinite(Number(price)) ||
      Number(price) <= 0
    ) {
      setError("Informations invalides.");
      return;
    }

    try {
      setSaving(true);
      setError(null);
      await onUpdate(id, {
        title: title.trim(),
        author: author.trim(),
        price: Number(price),
      });
      navigate("/books");
    } catch {
      setError("Impossible de modifier le livre.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="loading">Chargement...</p>;
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h2>Modifier le livre</h2>

      <label htmlFor="edit-title">Titre</label>
      <input
        id="edit-title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <label htmlFor="edit-author">Auteur</label>
      <input
        id="edit-author"
        type="text"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        required
      />

      <label htmlFor="edit-price">Prix</label>
      <input
        id="edit-price"
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        min="0.01"
        step="0.01"
        required
      />

      {error && <p className="error">{error}</p>}

      <button type="submit" disabled={saving}>
        {saving ? "Modification..." : "Enregistrer"}
      </button>

      <Link to="/books">Annuler</Link>
    </form>
  );
}
