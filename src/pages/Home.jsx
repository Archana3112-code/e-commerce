import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard.jsx";
import Loading from "../components/Loading.jsx";

function Home() {
  // ----- State -----
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("none");

  // ----- Fetch categories (runs once when the page loads) -----
  useEffect(() => {
    fetch("https://fakestoreapi.com/products/categories")
      .then((response) => response.json())
      .then((data) => setCategories(data))
      .catch(() => setCategories([])); // dropdown still shows "All Categories"
  }, []);

  // ----- Fetch products (runs again whenever selectedCategory changes) -----
  useEffect(() => {
    setLoading(true);
    setError("");

    const url =
      selectedCategory === "all"
        ? "https://fakestoreapi.com/products"
        : `https://fakestoreapi.com/products/category/${encodeURIComponent(selectedCategory)}`;

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Server error");
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Sorry, we could not load the products. Please try again later.");
        setLoading(false);
      });
  }, [selectedCategory]);

  // ----- Search (by title) -----
  const searchedProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchText.trim().toLowerCase())
  );

  // ----- Sort (copy the array first so we do not change the original) -----
  const visibleProducts = [...searchedProducts];
  if (sortOrder === "low") {
    visibleProducts.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "high") {
    visibleProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <section>
      <h1>Our Products</h1>

      {/* Search, category and sort controls */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search products by title..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          aria-label="Search products"
        />

        <select
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
          aria-label="Filter by category"
        >
          <option value="all">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value)}
          aria-label="Sort products"
        >
          <option value="none">Sort by</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      {/* Conditional rendering: loading, error, empty or the product grid */}
      {loading && <Loading message="Loading products..." />}
      {error && <p className="message error">{error}</p>}
      {!loading && !error && visibleProducts.length === 0 && (
        <p className="message">No products match your search.</p>
      )}

      <div className="product-grid">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default Home;
