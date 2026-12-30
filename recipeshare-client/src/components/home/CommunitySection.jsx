import { Link } from "react-router-dom";

export default function CommunitySection() {
  return (
    <section className="home-community">
      <div className="home-community-content">
        <span className="home-eyebrow">MORE THAN JUST RECIPES</span>

        <h2>
          Good food tastes better
          <span> when it's shared.</span>
        </h2>

        <p>
          Become part of a community that celebrates homemade food, creative
          cooking and the stories behind every recipe.
        </p>

        <Link to="/register" className="home-primary-button">
          Join Our Community
        </Link>
      </div>

      <div className="home-community-image">
        <img
          src="/images/community-cooking.webp"
          alt="People enjoying cooking together"
          loading="lazy"
        />
      </div>
    </section>
  );
}
