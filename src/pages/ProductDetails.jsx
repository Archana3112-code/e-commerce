import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import Loading from "../components/Loading.jsx";

function ProductDetails() {
  const { id } = useParams(); // reads :id from the URL (/product/:id)
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Server error");
        }
        return response.text(); // text first, because an unknown id may return an empty body
      })
      .then((text) => {
        if (text === "") {
          setProduct(null);
          setError("Product not found.");
        } else {
          setProduct(JSON.parse(text));
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Sorry, we could not load this product. Please try again later.");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <Loading message="Loading product..." />;

  if (error || !product) {
    return (
      <div>
        <p className="message error">{error || "Product not found."}</p>
        <Link to="/" className="back-link">← Back to Products</Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/" className="back-link">← Back to Products</Link>

      <div className="details">
        <img src={product.image} alt={product.title} className="details-image" />
        <div className="details-info">
          <h1>{product.title}</h1>
          <p className="category">Category: {product.category}</p>
          <p className="price big">${product.price.toFixed(2)}</p>
          <p className="rating">
            ⭐ {product.rating.rate} ({product.rating.count} reviews)
          </p>
          <p>{product.description}</p>
          <button className="btn" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
