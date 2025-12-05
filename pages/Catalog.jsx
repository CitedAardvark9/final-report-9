import { useEffect, useState, useContext } from "react";
import Product from "../components/Product";
import "./Catalog.css";
import DataService from "../services/dataService";
import GlobalContext from "../state/globalContext";

function Catalog() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { cart } = useContext(GlobalContext); // to show cart info

  useEffect(() => {
    try {
      const service = new DataService();
      const data = service.getProducts();
      setProducts(data);
    } catch (err) {
      console.error(err);
      setError("Could not load products. Try again later.");
    } finally {
      setLoading(false);
    }
  }, []); // runs only once

  // Build category list from products
  const categories = ["All", ...new Set(products.map((p) => p.category || "Other"))];

  // Filter products by search + category
  const filteredProducts = products.filter((p) => {
    const matchesCategory = category === "All" || p.category === category;
    const matchesQuery = p.title
      ?.toLowerCase()
      .includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="catalog-container container">
      <div className="catalog-header">
        <div>
          <h1 className="catalog-title mb-1">Product Catalog</h1>
          <p className="catalog-subtitle">
            Showing <strong>{filteredProducts.length}</strong> of{" "}
            {products.length} products
          </p>
        </div>

        <div className="catalog-cart-info">
          <span>🛒 Items in cart: <strong>{cart.length}</strong></span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="catalog-toolbar">
        <input
          type="text"
          className="form-control"
          placeholder="Search products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <select
          className="form-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === "All" ? "All categories" : cat}
            </option>
          ))}
        </select>
      </div>

      {/* Content states */}
      {loading && <p className="text-muted mt-3">Loading products...</p>}
      {error && <p className="text-danger mt-3">{error}</p>}

      {!loading && !error && filteredProducts.length === 0 && (
        <p className="mt-3 text-muted">
          No products match your search/filter.
        </p>
      )}

      {/* Grid */}
      <div className="catalog-grid mt-3">
        {!loading &&
          !error &&
          filteredProducts.map((prod) => (
            <Product key={prod._id} data={prod} />
          ))}
      </div>
    </div>
  );
}

export default Catalog;
