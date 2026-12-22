import { Link } from "react-router-dom";

export default function ErrorPage() {
  return (
    <div className="error-page">
      <h1>404</h1>
      <h2>Page introuvable</h2>
      <p>La page demandée n'existe pas.</p>
      <Link to="/">Retour à l'accueil</Link>
    </div>
  );
}
