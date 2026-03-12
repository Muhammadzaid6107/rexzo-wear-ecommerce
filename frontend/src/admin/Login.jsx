import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Login = ({ onLogin }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  // 🔥 show popup when redirected from signup
  useEffect(() => {
    if (location.state?.success) {
      alert(location.state.success);
    }
  }, [location.state]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Login successful");
        onLogin(); 
      } else {
        setMessage(data.error); // fixed error message
      }
    } catch (error) {
      setMessage("Server error");
      console.error(error);
    }
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleSubmit}>
        <h2>Admin Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>

        {message && <p>{message}</p>}

        <div className="createline">
          <p>
            Create New Account{" "}
            <button
              type="button"
              onClick={() => navigate("/admin/signup")}
            >
              Signup
            </button>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
