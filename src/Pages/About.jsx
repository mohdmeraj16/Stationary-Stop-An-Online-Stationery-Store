// function About () {
//     return (
//         <div>
//             <h1>About page...</h1>
//         </div>
//     )
// }
// export default About;

import React from "react";
import Navbar from "../Component/Navbar";

function About() {
  return (
    <div>
      <Navbar />
      <div className="about-section container py-5">
        {/* Hero Section */}
        <div className="text-center mb-5">
          <h1 className="about-title">Welcome to Our lovely Bakery</h1>
          <p className="about-text">
            At Sweet Crust Bakery, we craft delightful baked goods with love and
            passion. From fresh breads to custom cakes, our mission is to bring
            happiness to every table.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="row text-center mb-5">
          <div className="col-md-6 mb-4">
            <div className="about-card p-4 h-100">
              <h3>Our Mission</h3>
              <p>
                To deliver freshly baked, delicious products while creating a
                warm and welcoming experience for every customer.
              </p>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="about-card p-4 h-100">
              <h3>Our Vision</h3>
              <p>
                To be the leading bakery in our city, recognized for quality,
                creativity, and love in every bite.
              </p>
            </div>
          </div>
        </div>

        {/* Story Section */}
        <div className="story-section p-4 rounded">
          <h2 className="story-title">Our Story</h2>
          <p className="story-text">
            Sweet Crust Bakery was founded in 2010 with a passion for baking and
            creating happiness through food. We started as a small local bakery
            and have grown into a beloved destination for fresh breads, cakes,
            pastries, and more. Our commitment to quality and flavor remains at
            the heart of everything we do.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
