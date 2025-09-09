import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/register", { username, email, password });
      alert("Registered Successfully!");
      navigate("/");
    } catch {
      alert("Registration Failed");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card shadow-lg">
        <h3 className="text-center mb-3">Register</h3>
        <form onSubmit={handleRegister}>
          <input type="text" className="form-control mb-3" placeholder="Username"
            value={username} onChange={(e) => setUsername(e.target.value)} />
          <input type="email" className="form-control mb-3" placeholder="Email"
            value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" className="form-control mb-3" placeholder="Password"
            value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="submit" className="btn btn-success w-100">Register</button>
        </form>
      </div>
    </div>
  );
}

export default Register;
