import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  function handleLogoutClick() {
    onLogout();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <h2>Book Store</h2>
      <div className="nav-links">
        <NavLink to="/" end>
          Accueil
        </NavLink>
        <NavLink to="/books">Livres</NavLink>
        <NavLink to="/contact">Contact</NavLink>

        {user ? (
          <>
            <span>Bonjour, {user.name}</span>
            <button type="button" onClick={handleLogoutClick}>
              Déconnexion
            </button>
          </>
        ) : (
          <NavLink to="/login">Connexion</NavLink>
        )}
      </div>
    </nav>
  );
}
