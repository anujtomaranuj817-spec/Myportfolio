import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company Info */}
        <div className="footer-col">
          <h3>Code-X Technologies</h3>
          <p>
            Code-X Technologies is a leading software development company
            providing innovative IT solutions including web applications,
            enterprise software and consulting services.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Clients</li>
            <li>Services</li>
            <li>Solutions</li>
            <li>Survey Solution</li>
            <li>About Us</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* Products */}
        <div className="footer-col">
          <h3>Our Products</h3>
          <ul>
            <li>CRM Software</li>
            <li>School Management System</li>
            <li>Library Management System</li>
            <li>LAN Monitoring System</li>
            <li>Survey Solution Software</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h3>Contact Us</h3>
          <p>📍 Indore, Madhya Pradesh, India</p>
          <p>📞 0731-4088816</p>
          <p>📱 93019-70501</p>
          <p>✉ support@code-x.in</p>
        </div>

      </div>

      {/* Bottom Bar */}

      <div className="footer-bottom">
        © {new Date().getFullYear()} Code-X Technologies. All Rights Reserved.
      </div>

    </footer>
  );
}
