import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>E-Commerce</h3>
        <p>Your one-stop shop for all gadgets and electronics.</p>

        <div className="footer-links">
          <a href="/home">Home</a>
          <a href="/products">Products</a>
          <a href="/wishlist">Wishlist</a>
          <a href="/cart">Cart</a>
          <a href="/dashboard">Dashboard</a>
        </div>

        <p className="footer-copy">© {new Date().getFullYear()} E-Commerce. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
