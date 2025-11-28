import React from "react";
import "./App.css";

function App() {
  return (
    <div className="wrapper">

      {/* <div className="outer-border"> */}
      <div className="container">

        {/* LEFT PANEL */}
        <div className="left-panel">
          <h4 className="quote-heading">
            A WISE QUOTE 
            <span className="quote-line"></span>
          </h4>

          <div className="left-bottom-text">
            <h1 className="main-title">
              Get <br />
              Everything <br />
              You Want
            </h1>

            <p className="subtitle">
              You can get everything you want if you work hard, trust the
              process, and stick to the plan.
            </p>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="right-panel">
          <div className="logo">🌐 Cogie</div>

          <div className="welcome-text">
            <h1>Welcome Back</h1>
            <p>Enter your email and password to access your account!</p>
          </div>

          <div className="form">
            <label>Email</label>
            <input type="email" placeholder="Enter your email" />

            <label>Password</label>
            <input type="password" placeholder="Enter your password" />

            <div className="remember-me">
              <label className="remember">
                <input type="checkbox" /> Remember me
              </label>
              <a href="/" className="forgot">Forgot Password?</a>
            </div>

            <button className="signin-btn">Sign In</button>
            <button className="google-btn">Sign in with Google</button>

            <p className="signup-text">
              Don’t have an account? <a href="/">Sign Up</a>
            </p>
          </div>
        </div>

      </div>
      {/* </div> */}

    </div>
  );
}

export default App;
