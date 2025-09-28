import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleSignup() {
    if (!username || !password) {
      alert("Please fill all fields");
      return;
    }
    localStorage.setItem("username", username);
    localStorage.setItem("password", password);
    alert("Signup successful! Please login.");
    navigate("/login");
  }

  return (
    <div className="auth-container">
      <h1>Signup</h1>
      <input type="text" placeholder="Enter Username" value={username} onChange={(e) => setUsername(e.target.value)} />
      <input type="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleSignup}>Signup</button>
    </div>
  );
}

export default Signup;
