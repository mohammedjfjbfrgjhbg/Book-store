import { useState } from "react";
import BookCard from "../components/BookCard";
import BookForm from "../components/BookForm";

export default function BooksPage({ books, onAdd, onDelete }) {
  const [search, setSearch] = useState("");

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <h1>Catalogue des livres</h1>

      <BookForm onAdd={onAdd} />

      <input
        type="text"
        placeholder="Rechercher un livre..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p>Nombre de livres : {filteredBooks.length}</p>

      {filteredBooks.length === 0 && <p>Aucun livre trouvé.</p>}

      <div className="books-grid">
        {filteredBooks.map((book) => (
          <BookCard key={book._id} book={book} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
}
