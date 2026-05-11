import React from "react";
import "./App.css";

export default function App() {
  return (
    <div className="container">
      
      {/* Background Glow */}
      <div className="glow glow1"></div>
      <div className="glow glow2"></div>

      <div className="content">
        
        {/* Badge */}
        <div className="badge">
          <span className="dot"></span>
          Launching Soon
        </div>

        {/* Logo */}
        <h1 className="logo">GARRIB</h1>

        <div className="line"></div>

        {/* Subtitle */}
        <p className="subtitle">
          Redefining modern streetwear with bold minimalism,
          premium aesthetics, and timeless identity.
        </p>

        {/* Email */}
        <div className="emailBox">
          <input
            type="email"
            placeholder="Enter your email"
          />

          <button>Notify Me</button>
        </div>

        {/* Stats */}
        <div className="stats">
          <div>
            <h2>2026</h2>
            <p>Launch Year</p>
          </div>

          <div>
            <h2>Premium</h2>
            <p>Quality</p>
          </div>

          <div>
            <h2>Global</h2>
            <p>Vision</p>
          </div>
        </div>

        {/* Social */}
        <div className="socials">
          <a
            href="https://instagram.com/_garrib"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
              alt="Instagram"
            />
          </a>
        </div>

        {/* Footer */}
        <p className="footer">
          © 2026 GARRIB — All Rights Reserved
        </p>

      </div>
    </div>
  );
}