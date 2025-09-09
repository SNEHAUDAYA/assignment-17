import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/home");
    } catch {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card shadow-lg">
        <h3 className="text-center mb-3">Login</h3>
        <form onSubmit={handleLogin}>
          <input type="email" className="form-control mb-3" placeholder="Email"
            value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" className="form-control mb-3" placeholder="Password"
            value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="submit" className="btn btn-dark w-100">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
