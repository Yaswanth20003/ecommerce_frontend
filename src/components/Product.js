import './Product.css';

function Product({ img, name, price, description }) {
  function addToCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ name, price, description, img });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${name} added to cart`);
  }

  function addToWishlist() {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    wishlist.push({ name, price, description, img });
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    alert(`${name} added to wishlist`);
  }

  return (
    <div className="product-card">
      <img className="product-img" src={img} alt={name} />
      <h2>{name}</h2>
      <h3>₹{price}</h3>
      <p>{description}</p>
      <button onClick={addToCart}>Add to Cart</button>
      <button onClick={addToWishlist} style={{ marginLeft: "5px", background: "purple" }}>
        Add to Wishlist
      </button>
    </div>
  );
}

export default Product;
