import React from "react";
import Navbar from "../components/Navbar";
import Product from "../components/Product";
import p1 from "../assets/p1.jpeg";
import p2 from "../assets/p2.jpeg";
import p3 from "../assets/p3.jpeg";

function ProductDetails() {
  return (
    <>
      <Navbar />
      <div className="product-container">
        <Product img={p1} name="Laptop" price="55000" description="A powerful laptop for work and gaming." />
        <Product img={p2} name="Smartphone" price="20000" description="A sleek smartphone with amazing features." />
        <Product img={p3} name="Headphones" price="2000" description="High-quality headphones with deep bass." />
         <Product img={p1} name="Laptop" price="55000" description="A powerful laptop for work and gaming." />
        <Product img={p2} name="Smartphone" price="20000" description="A sleek smartphone with amazing features." />
        <Product img={p3} name="Headphones" price="2000" description="High-quality headphones with deep bass." />
         <Product img={p1} name="Laptop" price="55000" description="A powerful laptop for work and gaming." />
        <Product img={p2} name="Smartphone" price="20000" description="A sleek smartphone with amazing features." />
        <Product img={p3} name="Headphones" price="2000" description="High-quality headphones with deep bass." />
         <Product img={p1} name="Laptop" price="55000" description="A powerful laptop for work and gaming." />
        <Product img={p2} name="Smartphone" price="20000" description="A sleek smartphone with amazing features." />
        <Product img={p3} name="Headphones" price="2000" description="High-quality headphones with deep bass." />
        
      </div>
    </>
  );
}

export default ProductDetails;
