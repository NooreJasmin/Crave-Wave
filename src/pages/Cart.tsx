import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

interface CartItem {
  name: string;
  price: number;
  img?: string;
  source?: string;
  quantity: number;
  scheduledTime?: string; // Added field
}

const Cart: React.FC = () => {
  const navigate = useNavigate();
  const [cart, setCart] = React.useState<CartItem[]>(
    JSON.parse(localStorage.getItem("cart") || "[]")
  );

  const checkLogin = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      alert("⚠️ Please login first!");
      navigate("/login");
    }
  };

  React.useEffect(() => {
    checkLogin();

    const syncCart = () => {
      setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
    };

    window.addEventListener("storage", syncCart);
    return () => window.removeEventListener("storage", syncCart);
  }, []);

  const increaseQty = (item: CartItem) => {
    const updatedCart = cart.map(c =>
      c.name === item.name && c.source === item.source
        ? { ...c, quantity: c.quantity + 1 }
        : c
    );
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const decreaseQty = (item: CartItem) => {
    const updatedCart = cart
      .map(c =>
        c.name === item.name && c.source === item.source
          ? { ...c, quantity: c.quantity - 1 }
          : c
      )
      .filter(c => c.quantity > 0);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{ padding: 20, textAlign: "center", fontFamily: "Arial, sans-serif" }}>
      <h1>Your Cart 🛒</h1>

      {cart.length === 0 ? <p>No items in cart.</p> : (
        <>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {cart.map((item, index) => (
              <li key={index} style={{ margin: "15px 0", borderBottom: "1px solid #ccc", paddingBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "15px" }}>
                  {item.img && <img src={item.img} alt={item.name} style={{ width: "50px", borderRadius: "5px" }} />}
                  <div style={{ textAlign: "left" }}>
                    <strong>{item.name}</strong> <br />
                    <span style={{ fontSize: "12px", color: "#666" }}>Source: {item.source}</span>
                    {/* SHOW SCHEDULED TIME IF IT EXISTS */}
                    {item.scheduledTime && (
                      <div style={{ fontSize: "11px", color: "#e67e22" }}>🕒 Scheduled: {item.scheduledTime}</div>
                    )}
                  </div>
                  <span>₹{item.price}</span>
                </div>

                <div style={{ marginTop: 8 }}>
                  <button onClick={() => decreaseQty(item)}>−</button>
                  <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                  <button onClick={() => increaseQty(item)}>+</button>
                </div>
              </li>
            ))}
          </ul>
          <h3>Total: ₹{total}</h3>
        </>
      )}

      <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: 20 }}>
        <Link to="/restaurant">
          <button style={{ padding: "10px 20px", cursor: "pointer" }}>Continue Shopping</button>
        </Link>
        <Link to="/checkout">
          <button
            style={{
              padding: "10px 20px",
              backgroundColor: cart.length === 0 ? "#ccc" : "darkcyan",
              color: cart.length === 0 ? "#666" : "white",
              border: "none",
              borderRadius: 5,
              cursor: cart.length === 0 ? "not-allowed" : "pointer"
            }}
            onClick={() => {
              if (cart.length === 0) {
                alert("⚠️ Your cart is empty! You will be redirected to home page.");
                setTimeout(() => {
                   navigate("/");
                }, 0);  
              } else {
                navigate("/checkout");
              }
            }}
          >
            Proceed to Checkout
          </button>

        </Link>
      </div>
    </div>
  );
};

export default Cart;