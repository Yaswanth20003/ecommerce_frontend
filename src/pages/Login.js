import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleLogin() {
    const savedUser = localStorage.getItem("username");
    const savedPass = localStorage.getItem("password");

    if (username === savedUser && password === savedPass) {
      localStorage.setItem("isLoggedIn", true);
      navigate("/products");
    } else {
      alert("Invalid credentials");
    }
  }

  return (
    <div className="auth-container">
      <h1>Login</h1>
      <input type="text" placeholder="Enter Username" value={username} onChange={(e) => setUsername(e.target.value)} />
      <input type="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
