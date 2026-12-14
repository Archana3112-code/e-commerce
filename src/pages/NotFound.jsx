import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="empty-cart">
      <h1>404 - Page Not Found</h1>
      <p className="message">Sorry, the page you are looking for does not exist.</p>
      <Link to="/" className="btn">Go to Home</Link>
    </div>
  );
}

export default NotFound;
