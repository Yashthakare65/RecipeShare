import { useEffect, useState } from "react";
import { api } from "../lib/api.js";

import HeroSection from "../components/home/HeroSection.jsx";
import CategorySection from "../components/home/CategorySection.jsx";
import FeaturedRecipes from "../components/home/FeaturedRecipes.jsx";
import RecipeGrid from "../components/home/RecipeGrid.jsx";
import CommunitySection from "../components/home/CommunitySection.jsx";
import HomeFooter from "../components/home/HomeFooter.jsx";

export default function Home() {
  const [recipes, setRecipes] = useState([]);
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchRecipes();
  }, []);

  async function fetchRecipes(selectedCategory = "") {
    try {
      setLoading(true);
      setError("");

      const params = selectedCategory
        ? { params: { category: selectedCategory } }
        : undefined;

      const { data } = await api.get("/recipes", params);

      setRecipes(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch recipes:", err);
      setError("We could not load recipes. Please try again.");
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }

  function handleCategorySelect(selectedCategory) {
    setCategory(selectedCategory);
    fetchRecipes(selectedCategory);
  }

  return (
    <div className="home-page">
      <HeroSection />

      <CategorySection onSelectCategory={handleCategorySelect} />

      <FeaturedRecipes recipes={recipes} />

      <section className="home-explore-wrapper">
        {loading ? (
          <div className="home-status-message">
            Loading delicious recipes...
          </div>
        ) : error ? (
          <div className="home-status-message home-error">
            <p>{error}</p>

            <button
              type="button"
              className="home-primary-button"
              onClick={() => fetchRecipes(category)}
            >
              Try Again
            </button>
          </div>
        ) : (
          <RecipeGrid
            recipes={recipes}
            category={category}
            onSelectCategory={handleCategorySelect}
          />
        )}
      </section>

      <CommunitySection />

      <HomeFooter />
    </div>
  );
}
