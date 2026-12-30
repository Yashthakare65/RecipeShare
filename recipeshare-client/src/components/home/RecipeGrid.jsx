import { Link } from "react-router-dom";
import { toAbsoluteUrl } from "../../lib/api.js";

const categories = ["Breakfast", "Dinner", "Vegan", "Dessert"];

export default function RecipeGrid({ recipes, category, onSelectCategory }) {
  return (
    <section className="home-recipe-explore" id="explore">
      <div className="home-section-heading home-recipe-heading">
        <div>
          <span className="home-eyebrow">FROM OUR COMMUNITY</span>
          <h2>Discover Recipes</h2>
          <p>Find something delicious to make today.</p>
        </div>

        <select
          className="home-category-select"
          value={category}
          onChange={(event) => onSelectCategory(event.target.value)}
          aria-label="Filter recipes by category"
        >
          <option value="">All categories</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {recipes.length === 0 ? (
        <div className="home-empty-state">
          <h3>No recipes found</h3>
          <p>There are no recipes in this category yet.</p>

          {category && (
            <button
              type="button"
              className="home-secondary-button"
              onClick={() => onSelectCategory("")}
            >
              View all recipes
            </button>
          )}
        </div>
      ) : (
        <div className="home-recipe-grid">
          {recipes.map((recipe) => {
            const recipeId = recipe.id || recipe._id;
            const rating = Number(recipe.averageRating);

            return (
              <Link
                className="home-recipe-card"
                key={recipeId}
                to={`/recipe/${recipeId}`}
              >
                <div className="home-recipe-image">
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

                <div className="home-recipe-card-content">
                  <div className="home-recipe-card-title">
                    <h3>{recipe.title}</h3>

                    {Number.isFinite(rating) && (
                      <span className="home-recipe-rating">
                        ★ {rating.toFixed(1)}
                      </span>
                    )}
                  </div>

                  <p className="home-recipe-description">
                    {recipe.description}
                  </p>

                  <div className="home-recipe-tags">
                    {(recipe.categories || []).map((item) => (
                      <span className="home-recipe-tag" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
