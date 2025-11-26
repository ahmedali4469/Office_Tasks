import React from "react";
import { Link } from "react-router-dom";
import Plant from "../assets/sign-up.jpg";

export default function Login() {
  return (
    <div className="container">
      <div className="form-box">
        <h1>Welcome back!</h1>
        <p>Enter your credentials to access your account</p>

        <form className="form">
          <label>Email address</label>
          <input type="email" placeholder="Enter your email" />

          <label>Password</label>
          <input type="password" placeholder="Enter your password" />

          <div className="checkbox">
            <input type="checkbox" />
            <span>Remember me for 30 days</span>
          </div>

          <button className="btn primary">Login</button>
        </form>

        <div className="social-buttons">
          <button className="btn google">Sign in with Google</button>
          <button className="btn apple">Sign in with Apple</button>
        </div>

        <p>
          Don't have an account? <Link to="/">Sign up</Link>
        </p>
      </div>

      <div className="image-box">
        <img src={Plant} alt="plant" />
      </div>
    </div>
  );
}
