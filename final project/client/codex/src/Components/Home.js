import React from "react";
import "./Home.css";

// import slide1 from "../assets/slide1.jpg";
// import slide2 from "../assets/slide2.jpg";
// import slide3 from "../assets/slide3.jpg";

export default function Home(){

return(

<>

{/* SLIDER */}

<div id="heroSlider" className="carousel slide" data-bs-ride="carousel">

<div className="carousel-inner">

<div className="carousel-item active">
<img src="https://code-x.in/images/slider.png" className="slider-img" alt="slide"/>
</div>

<div className="carousel-item">
<img  className="slider-img" alt="slide"/>
</div>

<div className="carousel-item">
<img className="slider-img" alt="slide"/>
</div>

</div>

</div>


{/* ABOUT */}

<section className="about">

<h2 className="section-title">Welcome to Code-X Technologies</h2>

<p>
In the present scenario most of the countries rely on Indian software
companies for development because India has strong expertise in IT and
software engineering services.
</p>

</section>


{/* SERVICES */}

<section className="services">

<div className="container">

<h2 className="section-title">Our Services</h2>

<div className="row">

<div className="col-md-3">
<div className="service-card">
<h5>Product Development</h5>
<p>Custom enterprise software development.</p>
</div>
</div>

<div className="col-md-3">
<div className="service-card">
<h5>Research & Consulting</h5>
<p>Professional IT consulting services.</p>
</div>
</div>

<div className="col-md-3">
<div className="service-card">
<h5>Web Applications</h5>
<p>Modern scalable web solutions.</p>
</div>
</div>

<div className="col-md-3">
<div className="service-card">
<h5>Architecture Design</h5>
<p>High performance software architecture.</p>
</div>
</div>

</div>

</div>

</section>

</>

)

}
