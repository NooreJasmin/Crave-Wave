import { useState } from "react";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom"; // Hook for navigation
import qrImage from "../assets/QR.png"; 

export default function Payment() {
  const [phone, setPhone] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverStar, setHoverStar] = useState(0);

  const navigate = useNavigate(); // Initialize navigate

  const sendMessage = () => {
    if (!phone) {
      alert("Please enter WhatsApp number");
      return;
    }

    const message =
      "🍔 Order confirmed! Crave Wave is preparing your food 😋 Enjoy your meal! 🛵";

    window.open(
      `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(
        message
      )}`,
      "_blank"
    );
  };

  const handlePaymentDone = async () => {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      alert("Please login to confirm payment");
      return;
    }

    // Updating the order in Supabase
    const { error } = await supabase
      .from("orders")
      .update({ 
        payment_status: "paid", 
        status: "preparing" 
      })
      .eq("customer_id", user.id)
      .eq("payment_status", "unpaid")
      .order("created_at", { ascending: false })
      .limit(1);

    if (error) {
      alert("Error: " + error.message);
    } else {
      // Success! Move to the OrderSuccess screen
      navigate("/order-success"); 
    }
  };

  const submitFeedback = () => {
    if (!rating) return alert("Please tap a star rating ⭐");
    alert(`Thanks! You rated us ⭐ ${rating}/5`);
  };

  return (
    <>
      <style>{`
      .payment-container {
        max-width: 420px;
        margin: 40px auto;
        padding: 24px;
        text-align: center;
        color: black;
        border-radius: 14px;
        background: #ffffff;
        border: 1px solid #e8e8e8;
        box-shadow: 0 4px 15px rgba(0,0,0,0.06);
        font-family: "Poppins", Arial, sans-serif;
      }
      .pay-btn {
        padding: 12px;
        width: 100%;
        font-size: 16px;
        border-radius: 10px;
        background: darkcyan;
        border: none;
        color: white;
        margin-top: 14px;
        cursor: pointer;
        transition: background 0.3s;
      }
      .pay-btn:hover { background: #007070; }
      .phone-input {
        width: 100%;
        box-sizing: border-box;
        padding: 10px;
        margin-top: 14px;
        border-radius: 8px;
        border: 1px solid #ccc;
        font-size: 15px;
      }
      .star-box {
        display: flex;
        justify-content: center;
        gap: 8px;
        font-size: 34px;
        margin-top: 20px;
        cursor: pointer;
        user-select: none;
      }
      .star {
        color: #ccc;
        transition: 0.25s;
      }
      .star.fill {
        color: gold;
      }
      `}</style>

      <div className="payment-container">
        <h2>💳 Payment</h2>

        <img
          src="https://www.logo.wine/a/logo/PhonePe/PhonePe-Logo.wine.svg"
          width={100}
          alt="PhonePe"
        />

        <p>Scan & Pay</p>

        <img src={qrImage} alt="UPI QR" style={{ width: 200, borderRadius: 8, border: "1px solid #eee" }} />
        
        <button onClick={handlePaymentDone} className="pay-btn">
          Payment Done
        </button>

        <input
          type="tel"
          placeholder="Enter WhatsApp Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="phone-input"
        />

        <button className="pay-btn" onClick={sendMessage} style={{ backgroundColor: "#25D366" }}>
          Check Order on WhatsApp
        </button>

        <h3 style={{ marginTop: "30px" }}>Rate Your Experience</h3>

        <div className="star-box">
          {[1, 2, 3, 4, 5].map((num) => (
            <span
              key={num}
              className={num <= (hoverStar || rating) ? "star fill" : "star"}
              onMouseEnter={() => setHoverStar(num)}
              onMouseLeave={() => setHoverStar(0)}
              onClick={() => setRating(num)}
            >
              ★
            </span>
          ))}
        </div>

        <button className="pay-btn" onClick={submitFeedback} style={{ backgroundColor: "#444" }}>
          Submit ⭐
        </button>
      </div>
    </>
  );
}