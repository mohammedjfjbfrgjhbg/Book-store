import { useState } from "react";

export default function BookForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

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

    const book = {
      title: title.trim(),
      author: author.trim(),
      price: Number(price),
    };

    try {
      setSaving(true);
      setError(null);
      await onAdd(book);
      setTitle("");
      setAuthor("");
      setPrice("");
    } catch {
      setError("Impossible d'ajouter le livre.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h2>Ajouter un livre</h2>

      <label htmlFor="title">Titre</label>
      <input
        id="title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <label htmlFor="author">Auteur</label>
      <input
        id="author"
        type="text"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        required
      />

      <label htmlFor="price">Prix</label>
      <input
        id="price"
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        min="0.01"
        step="0.01"
        required
      />

      {error && <p className="error">{error}</p>}

      <button type="submit" disabled={saving}>
        {saving ? "Enregistrement..." : "Ajouter"}
      </button>
    </form>
  );
}
