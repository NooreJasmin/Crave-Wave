import React, { useState } from 'react';
import { supabase } from "../lib/supabase"; 
import { useNavigate } from 'react-router-dom';

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    address: '',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false); 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };


  const handleSignup = async () => {
    const { name, email, password, mobile, address } = formData;

    if (!name || !email || !password) {
      alert("Please fill required fields");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name, mobile, address }
      }
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Signup successful! Check your email to verify your account.");
      navigate('/login');
    }

    setLoading(false);
  };

  return (
    <div className="auth-container">
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap');
      </style>

      <h2>Create Account</h2>
      <p className="subtitle">Join our community today</p>

      <div className="input-group">
        <input type="text" name="name" placeholder="Name" onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} />
        <input type="tel" name="mobile" placeholder="Mobile Number" onChange={handleChange} />
        <textarea name="address" placeholder="Full Address" rows="3" onChange={handleChange} />

        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />
          <button type="button" className="toggle-btn" onClick={togglePasswordVisibility}>
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      <button className="signup-btn" onClick={handleSignup} disabled={loading}>
        {loading ? "Signing up..." : "Sign Up"}
      </button>

      <style>{`
        .auth-container { 
          max-width: 400px; 
          margin: 60px auto; 
          padding: 32px; 
          border-radius: 12px; 
          background: #ffffff;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          font-family: 'Inter', -apple-system, sans-serif;
        }
        h2 { margin: 0 0 8px 0; color: #1a1a1a; font-weight: 600; text-align: center; }
        .subtitle { margin-bottom: 24px; color: #666; font-size: 14px; text-align: center; }
        .input-group { display: flex; flex-direction: column; gap: 16px; }
        input, textarea { padding: 12px 16px; border-radius: 8px; border: 1px solid #e0e0e0; }
        .password-wrapper { display: flex; position: relative; }
        .password-wrapper input { width: 100%; padding-right: 60px; }
        .toggle-btn { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; }
        .signup-btn { margin-top: 24px; padding: 14px; background-color: #4f46e5; color: white; border: none; border-radius: 8px; font-weight: 600; width: 100%; }
      `}</style>
    </div>
  );
}

export default Signup;