import { Link } from "react-router-dom";
import { toAbsoluteUrl } from "../../lib/api.js";

export default function FeaturedRecipes({ recipes = [] }) {
  const featuredRecipes = [...recipes]
    .filter((recipe) => Number.isFinite(Number(recipe.averageRating)))
    .sort((a, b) => Number(b.averageRating) - Number(a.averageRating))
    .slice(0, 3);

  if (featuredRecipes.length === 0) {
    return null;
  }

  return (
    <section className="home-featured">
      <div className="home-section-heading">
        <div>
          <span className="home-eyebrow">WORTH TRYING</span>
          <h2>Featured Recipes</h2>
          <p>Community favourites to inspire your next meal.</p>
        </div>
      </div>

      <div className="home-featured-grid">
        {featuredRecipes.map((recipe) => {
          const recipeId = recipe.id || recipe._id;

          return (
            <Link
              to={`/recipe/${recipeId}`}
              className="home-featured-card"
              key={recipeId}
            >
              <div className="home-featured-image">
                {recipe.photoUrl ? (
                  <img
                    src={toAbsoluteUrl(recipe.photoUrl)}
                    alt={recipe.title}
                    loading="lazy"
                  />
                ) : (
                  <div className="home-recipe-image-placeholder">
                    RecipeShare
                  </div>
                )}
              </div>

              <div className="home-featured-content">
                <span className="home-featured-rating">
                  ★ {Number(recipe.averageRating).toFixed(1)} / 5
                </span>

                <h3>{recipe.title}</h3>

                <p>{recipe.description}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
