import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="home-hero">
      <div className="home-hero-content">
        <span className="home-eyebrow">A PLACE FOR FOOD LOVERS</span>

        <h1>
          Every recipe has a story.
          <span> What's yours?</span>
        </h1>

        <p>
          Discover delicious recipes, share your kitchen creations, and find
          inspiration for your next memorable meal.
        </p>

        <div className="home-hero-actions">
          <a href="#explore" className="home-primary-button">
            Explore Recipes
          </a>

          <Link to="/create" className="home-secondary-button">
            Share Your Recipe
          </Link>
        </div>
      </div>

      <div className="home-hero-image">
        <img src="/images/hero-food.webp" alt="A beautifully prepared meal" />
      </div>
    </section>
  );
}
