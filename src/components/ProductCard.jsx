import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

// Props are received using destructuring: { product }
function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      <h3 className="product-title">{product.title}</h3>
      <p className="price">${product.price.toFixed(2)}</p>
      <p className="rating">
        ⭐ {product.rating.rate} ({product.rating.count} reviews)
      </p>
      <div className="card-buttons">
        <Link to={`/product/${product.id}`} className="btn btn-outline">
          View Details
        </Link>
        <button className="btn" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
