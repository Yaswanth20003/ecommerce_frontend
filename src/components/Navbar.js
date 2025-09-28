import './Navbar.css';
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <h1 className="logo">E-Commerce</h1>

      <div className="search-box">
        <input type="text" placeholder="Search products..." />
        <button>Search</button>
      </div>

      <ul className="nav-links">
        <li onClick={() => navigate("/products")}>Products</li>
        <li onClick={() => navigate("/wishlist")}>Wishlist</li>
        <li onClick={() => navigate("/cart")}>Cart</li>
        <li onClick={handleLogout}>Logout</li>
      </ul>
    </nav>
  );
}

export default Navbar;
