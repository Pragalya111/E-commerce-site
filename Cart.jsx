import React, { useContext } from "react";
import { AuthContext } from "../App";
import { useNavigate } from "react-router-dom";

function Cart() {
  const { cartItems } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        cartItems.map((item, index) => (
          <div key={index} style={{ margin: "10px 0" }}>
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
          </div>
        ))
      )}

      <button onClick={() => navigate("/buy")}>Proceed to Buy</button>
    </div>
  );
}

export default Cart;
