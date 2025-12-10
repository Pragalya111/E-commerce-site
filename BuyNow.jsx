import React from "react";
import { useLocation } from "react-router-dom";

function BuyNow() {
  const location = useLocation();
  const product = location.state;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Buy Now</h2>

      {product ? (
        <>
          <h3>{product.name}</h3>
          <p>Price: ₹{product.price}</p>
        </>
      ) : (
        <p>Buying multiple items from cart...</p>
      )}

      <button>Confirm Purchase</button>
    </div>
  );
}

export default BuyNow;
