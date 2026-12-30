const categories = [
  {
    name: "Breakfast",
    image: "/images/category-breakfast.webp",
    description: "Start your day deliciously",
  },
  {
    name: "Dinner",
    image: "/images/category-dinner.webp",
    description: "Make evenings memorable",
  },
  {
    name: "Vegan",
    image: "/images/category-vegan.webp",
    description: "Fresh and plant-powered",
  },
  {
    name: "Dessert",
    image: "/images/category-dessert.webp",
    description: "A little sweetness",
  },
];

export default function CategorySection({ onSelectCategory }) {
  return (
    <section className="home-categories">
      <div className="home-section-heading">
        <div>
          <span className="home-eyebrow">FIND YOUR INSPIRATION</span>
          <h2>Explore by Category</h2>
        </div>
      </div>

      <div className="home-category-grid">
        {categories.map((category) => (
          <button
            type="button"
            className="home-category-card"
            key={category.name}
            onClick={() => onSelectCategory(category.name)}
          >
            <div className="home-category-image">
              <img src={category.image} alt={category.name} />
            </div>

            <div className="home-category-info">
              <h3>{category.name}</h3>
              <p>{category.description}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
