import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const savedWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(savedWishlist);
  }, []);

  function removeFromWishlist(index) {
    const updatedWishlist = [...wishlist];
    updatedWishlist.splice(index, 1);
    setWishlist(updatedWishlist);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
  }

  return (
    <>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <h2>Your Wishlist</h2>
        {wishlist.length === 0 ? (
          <p>No items in wishlist.</p>
        ) : (
          wishlist.map((item, index) => (
            <div key={index} style={{ borderBottom: "1px solid gray", padding: "10px 0" }}>
              <h3>{item.name} - ₹{item.price}</h3>
              <p>{item.description}</p>
              <button onClick={() => removeFromWishlist(index)}>Remove</button>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Wishlist;
