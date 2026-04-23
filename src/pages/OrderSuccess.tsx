import React from "react";
import { Link } from "react-router-dom";

const OrderSuccess: React.FC = () => {
  return (
    <div style={{ padding: "60px 20px", textAlign: "center", fontFamily: "Poppins, Arial, sans-serif" }}>
      <h1 style={{ fontSize: "3rem" }}>🎉</h1>
      <h1 style={{ color: "darkcyan" }}>Order Successful!</h1>
      <p style={{ fontSize: "1.1rem", color: "#555" }}>
        Thank you for your order. Your food is being prepared and will be delivered soon.
      </p>

      <Link to="/">
        <button style={{ 
          padding: "12px 24px", 
          marginTop: "20px", 
          backgroundColor: "darkcyan", 
          color: "white", 
          border: "none", 
          borderRadius: "8px", 
          cursor: "pointer",
          fontSize: "1rem" 
        }}>
          Back to Home
        </button>
      </Link>
    </div>
  );
};

export default OrderSuccess;