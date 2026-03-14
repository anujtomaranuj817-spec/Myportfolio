import React, { useState, useEffect } from "react";
import "./Navbar.css";
import logo1 from "../Components/logo1.png";
import { Link } from "react-router-dom";

export default function Navbar() {

const [user,setUser] = useState(false);

// check login
const callAboutPage = async () => {

try{

const res = await fetch("http://localhost:3001/about",{
method:"GET",
credentials:"include"
});

if(res.status === 200){
setUser(true);
}

}catch(error){
setUser(false);
}

};

useEffect(()=>{
callAboutPage();
},[]);


// logout function
const logoutUser = async () => {

await fetch("http://localhost:3001/logout",{
method:"GET",
credentials:"include"
});

window.location.href="/login";

};

  return (
    <>
      {/* TOP HEADER */}
      <div className="top-header">
        <div className="header-container">

          <div className="logo">
            <img src={logo1} alt="CodeX Logo"/>
          </div>

          <div className="contact">
            <span>✉ support@codex.in</span>
            <span>📞 0731-4088816, 93019-70501</span>
          </div>

        </div>
      </div>

      {/* NAVBAR */}
      <nav className="navbar">
        <ul className="nav-links">

          <li><Link to="/">Home</Link></li>
          <li><Link to="/clients">Clients</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/solutions">Solutions</Link></li>
          <li><Link to="/survey">Survey Solution</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>

          {
            user ? (

              <li>
                <button onClick={logoutUser} className="logout-btn">
                  Logout
                </button>
              </li>

            ) : (

              <>
                <li><Link to="/signup">Signup</Link></li>
                <li><Link to="/login">Login</Link></li>
              </>

            )
          }

        </ul>
      </nav>
    </>
  );
}