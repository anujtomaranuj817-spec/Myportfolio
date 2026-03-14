import React from 'react'
import Contact from './Components/Contact'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import About from './Components/About'
import Footer from './Components/Footer'
import Signup from "./Components/Signup";
import Login from "./Components/Login";

import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom"


const App = () => {
  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/signup" element={<Signup/>}/>
<Route path="/login" element={<Login/>}/>
        
      </Routes>
     <Footer/>
    </Router>
  )
}

export default App