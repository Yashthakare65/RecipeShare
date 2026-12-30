import { useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";

import Home from "./pages/Home.jsx";
import RecipeDetail from "./pages/RecipeDetail.jsx";
import CreateRecipe from "./pages/CreateRecipe.jsx";
import Favorites from "./pages/Favorites.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

import { AuthProvider, useAuth } from "./lib/auth.jsx";

function Nav() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const GITHUB_URL =
    import.meta.env.VITE_GITHUB_PROFILE_URL || "https://github.com/";

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/");
  };

  return (
    <header className="site-header">
      <div className="site-header-inner">
        {/* Brand */}
        <Link to="/" className="site-brand" onClick={closeMenu}>
          Recipe<span>Share.</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="site-nav" aria-label="Main navigation">
          <Link to="/#explore">Explore</Link>
          <Link to="/create">Create Recipe</Link>
          <Link to="/favorites">Favorites</Link>
        </nav>

        {/* Desktop Actions */}
        <div className="site-nav-actions">
          <a
            href={GITHUB_URL}
            className="site-github-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit GitHub"
          >
            GitHub ↗
          </a>

          {user ? (
            <>
              <span className="site-user-name">{user.name}</span>
              <button
                type="button"
                className="site-auth-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="site-login-link">
                Login
              </Link>
              <Link to="/register" className="site-signup-button">
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="site-menu-toggle"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`site-mobile-menu ${menuOpen ? "is-open" : ""}`}
      >
        <nav aria-label="Mobile navigation">
          <Link to="/#explore" onClick={closeMenu}>
            Explore
          </Link>
          <Link to="/create" onClick={closeMenu}>
            Create Recipe
          </Link>
          <Link to="/favorites" onClick={closeMenu}>
            Favorites
          </Link>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            GitHub ↗
          </a>

          {user ? (
            <>
              <span className="site-mobile-user">{user.name}</span>
              <button
                type="button"
                className="site-auth-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={closeMenu}>
                Login
              </Link>
              <Link
                to="/register"
                className="site-signup-button"
                onClick={closeMenu}
              >
                Sign Up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Nav />

      <main
        className={
          window.location.pathname === "/" ? "home-route-shell" : "container"
        }
        style={{ paddingTop: window.location.pathname === "/" ? 0 : 16 }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
          <Route path="/create" element={<CreateRecipe mode="create" />} />
          <Route path="/edit/:id" element={<CreateRecipe mode="edit" />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
    </AuthProvider>
  );
}
