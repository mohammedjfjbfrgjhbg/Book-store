import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../services/authService";

export default function LoginPage({ onAuthSuccess }) {
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const data = isRegister
        ? await registerUser({ name, email, password })
        : await loginUser({ email, password });

      onAuthSuccess(data.user);
      navigate("/books");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la connexion.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h2>{isRegister ? "Créer un compte" : "Connexion"}</h2>

      {isRegister && (
        <>
          <label htmlFor="name">Nom</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </>
      )}

      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <label htmlFor="password">Mot de passe</label>
      <input
        id="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      {error && <p className="error">{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Chargement..." : isRegister ? "S'inscrire" : "Se connecter"}
      </button>

      <button
        type="button"
        onClick={() => {
          setIsRegister(!isRegister);
          setError(null);
        }}
      >
        {isRegister
          ? "Déjà un compte ? Se connecter"
          : "Pas de compte ? Créer un compte"}
      </button>
    </form>
  );
}
