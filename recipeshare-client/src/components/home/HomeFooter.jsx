import { Link } from "react-router-dom";

export default function HomeFooter() {
  return (
    <footer className="home-footer">
      <div className="home-footer-main">
        <div className="home-footer-brand">
          <Link to="/" className="site-brand">
            Recipe<span>Share.</span>
          </Link>

          <p>Bringing food lovers together, one recipe at a time.</p>
        </div>

        <div className="home-footer-links">
          <h3>Explore</h3>
          <Link to="/#explore">Discover Recipes</Link>
          <Link to="/favorites">Favorites</Link>
          <Link to="/create">Share a Recipe</Link>
        </div>

        <div className="home-footer-links">
          <h3>Account</h3>
          <Link to="/login">Login</Link>
          <Link to="/register">Create Account</Link>
        </div>
      </div>

      <div className="home-footer-bottom">
        <p>© {new Date().getFullYear()} RecipeShare. All rights reserved.</p>
        <span>Made with love for food lovers.</span>
      </div>
    </footer>
  );
}
