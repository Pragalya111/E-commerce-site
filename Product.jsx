import React, { useContext } from "react";
import { AuthContext } from "../App";
import { useNavigate } from "react-router-dom";

const products = [
  { id: 1, name: "Laptop", price: 45000 },
  { id: 2, name: "Headphone", price: 1200 },
  { id: 3, name: "Bluetooth Speaker", price: 1800 },
  { id: 4, name: "Smart Watch", price: 2500 }
];

function Product() {
  const { cartItems, setCartItems } = useContext(AuthContext);
  const navigate = useNavigate();

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Electronics Store</h1>
      <button onClick={() => navigate("/cart")}>Go to Cart</button>

      <div>
        {products.map((p) => (
          <div key={p.id} style={{ marginTop: "15px" }}>
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
            <button onClick={() => navigate("/buy", { state: p })}>
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Product;
