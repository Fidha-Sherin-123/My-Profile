import React, { useState } from "react";
import "./login.css";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { app } from "./config/config";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const auth = getAuth(app);

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Login Successful
        const user = userCredential.user;
        console.log("Logged in User:", user);

        alert("Login Successful!");

        // Clear input fields
        setEmail("");
        setPassword("");
      })
      .catch((error) => {
        console.log("Error Code:", error.code);
        console.log("Error Message:", error.message);

        alert(error.message);
      });
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>LOGIN</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="options-row">
            <label className="remember-me">
              <input type="checkbox" /> Remember Me
            </label>

            <a href="/" className="forgot-password">
              Forgot Password?
            </a>
          </div>

          <button type="submit">LOGIN</button>
        </form>
      </div>
    </div>
  );
}