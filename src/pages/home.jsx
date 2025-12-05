import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const funnyPlaces = [
    "Barton in the Beans",
    "Upper Slaughter",
    "Great Snoring",
    "Scratchy Bottom",
    "Wigglesworth",
    "Nether Wallop",
  ];

  const hq = funnyPlaces[Math.floor(Math.random() * funnyPlaces.length)];

  return (
    <div className="home-hero">
      <div className="home-text">
        <h1>Welcome to My Online Store</h1>
        <p className="home-tagline">
          Mildly useful products, aggressively reasonable prices.
        </p>

        <p className="home-copy">
          Carefully curated from the finest warehouses and cardboard boxes the
          internet has to offer. Proudly operated from{" "}
          <strong>{hq}</strong>, UK — a place so small even Google Maps has to
          zoom in twice.
        </p>

        <ul className="home-list">
          <li>⚙️ Quality items that probably won’t explode.</li>
          <li>📦 Shipping speed: “Soon-ish”, depending on the post.</li>
          <li>🧾 Refund policy: emotionally supportive, legally vague.</li>
        </ul>

        <Link to="/catalog" className="home-cta">
          Browse the Catalog
        </Link>
      </div>

      <div className="home-image">
        <img
          src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=2070&auto=format&fit=crop"
          alt="Store banner"
        />
      </div>
    </div>
  );
}

export default Home;
