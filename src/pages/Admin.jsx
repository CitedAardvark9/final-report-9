// src/pages/Admin.jsx
import { useState } from "react";
import "./Admin.css";

function Admin() {
  // ===== PRODUCTS STATE =====
  const [prodTitle, setProdTitle] = useState("");
  const [prodCategory, setProdCategory] = useState("");
  const [prodPrice, setProdPrice] = useState("");
  const [products, setProducts] = useState([]);

  // ===== COUPONS STATE =====
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState("");
  const [coupons, setCoupons] = useState([]);

  // ===== HANDLERS: PRODUCTS =====
  function handleSaveProduct(e) {
    e.preventDefault();

    if (!prodTitle.trim()) return alert("Please enter a product title.");
    if (!prodPrice || Number(prodPrice) <= 0)
      return alert("Please enter a valid price.");

    const newProduct = {
      id: Date.now(),
      title: prodTitle.trim(),
      category: prodCategory.trim() || "Uncategorized",
      price: Number(prodPrice),
    };

    setProducts([...products, newProduct]);

    // clear form
    setProdTitle("");
    setProdCategory("");
    setProdPrice("");
  }

  // ===== HANDLERS: COUPONS =====
  function handleSaveCoupon(e) {
    e.preventDefault();

    if (!couponCode.trim()) return alert("Please enter a coupon code.");
    const disc = Number(couponDiscount);
    if (isNaN(disc) || disc <= 0 || disc > 90)
      return alert("Discount must be between 1 and 90.");

    const newCoupon = {
      id: Date.now(),
      code: couponCode.trim().toUpperCase(),
      discount: disc,
    };

    setCoupons([...coupons, newCoupon]);

    // clear form
    setCouponCode("");
    setCouponDiscount("");
  }

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-5">Store Administration</h1>

      <div className="admin-wrapper">
        {/* ================= LEFT: PRODUCTS ================= */}
        <section className="admin-left">
          <div className="admin-form">
            <h2 className="mb-3">Add Products</h2>

            <form onSubmit={handleSaveProduct}>
              <div className="mb-3">
                <label className="form-label" htmlFor="prodTitle">
                  Title
                </label>
                <input
                  id="prodTitle"
                  type="text"
                  className="form-control"
                  value={prodTitle}
                  onChange={(e) => setProdTitle(e.target.value)}
                  placeholder="e.g. Mechanical Keyboard"
                />
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="prodCategory">
                  Category
                </label>
                <input
                  id="prodCategory"
                  type="text"
                  className="form-control"
                  value={prodCategory}
                  onChange={(e) => setProdCategory(e.target.value)}
                  placeholder="e.g. Peripherals"
                />
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="prodPrice">
                  Price
                </label>
                <input
                  id="prodPrice"
                  type="number"
                  className="form-control"
                  value={prodPrice}
                  onChange={(e) => setProdPrice(e.target.value)}
                  placeholder="e.g. 59.99"
                  min="0"
                  step="0.01"
                />
              </div>

              <div className="text-center">
                <button type="submit" className="btn btn-dark">
                  Save Product
                </button>
              </div>
            </form>

            {/* Products List */}
            <h3 className="mt-4">Products List</h3>
            {products.length === 0 ? (
              <p className="text-muted">No products added yet.</p>
            ) : (
              <ul className="list-group">
                {products.map((p) => (
                  <li
                    key={p.id}
                    className="list-group-item d-flex justify-content-between"
                  >
                    <span>
                      {p.title}{" "}
                      <small className="text-muted">({p.category})</small>
                    </span>
                    <span>${p.price.toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* ================= RIGHT: COUPONS ================= */}
        <section className="admin-right">
          <div className="admin-form">
            <h2 className="mb-3">Add Coupons</h2>

            <form onSubmit={handleSaveCoupon}>
              <div className="mb-3">
                <label className="form-label" htmlFor="couponCode">
                  Code
                </label>
                <input
                  id="couponCode"
                  type="text"
                  className="form-control"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="e.g. SPRING20"
                />
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="couponDiscount">
                  Discount (%)
                </label>
                <input
                  id="couponDiscount"
                  type="number"
                  className="form-control"
                  value={couponDiscount}
                  onChange={(e) => setCouponDiscount(e.target.value)}
                  placeholder="e.g. 20"
                  min="1"
                  max="90"
                />
              </div>

              <div className="text-center mb-3">
                <button type="submit" className="btn btn-dark">
                  Save Coupon
                </button>
              </div>
            </form>

            {/* Coupons List */}
            <h3 className="mt-4">Coupons List</h3>
            {coupons.length === 0 ? (
              <p className="text-muted">No coupons added yet.</p>
            ) : (
              <ul className="list-group">
                {coupons.map((c) => (
                  <li
                    key={c.id}
                    className="list-group-item d-flex justify-content-between"
                  >
                    <span>{c.code}</span>
                    <span>{c.discount}% off</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Admin;
