// function Services () {
//     return (
//         <div>
//             <h1>Service page...</h1>
//         </div>
//     )
// }
// export default Services;

import React from "react";
import {
  FaBirthdayCake,
  FaBreadSlice,
  FaCoffee,
  FaCookie,
} from "react-icons/fa";
import Navbar from "../Component/Navbar";

function Services() {
  const services = [
    {
      icon: <FaBirthdayCake />,
      title: "Custom Cakes",
      description:
        "Delicious custom cakes for birthdays, weddings, and special occasions.",
    },
    {
      icon: <FaBreadSlice />,
      title: "Fresh Bread",
      description:
        "Daily baked fresh bread with traditional and modern flavors.",
    },
    {
      icon: <FaCoffee />,
      title: "Beverages",
      description:
        "Freshly brewed coffee, tea, and smoothies to complement your treats.",
    },
    {
      icon: <FaCookie />,
      title: "Cookies & Pastries",
      description:
        "Wide variety of cookies, croissants, and pastries baked to perfection.",
    },
  ];

  return (
    <div>
      <Navbar />
      <div className="services-section container py-5">
        <div className="text-center mb-5">
          <h1 className="services-title">Our Services</h1>
          <p className="services-subtitle">
            We offer a range of baked goods and beverages to satisfy every
            taste.
          </p>
        </div>

        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-lg-3 col-md-6" key={index}>
              <div className="service-card p-4 text-center h-100">
                <div className="service-icon mb-3">{service.icon}</div>
                <h5 className="service-title">{service.title}</h5>
                <p className="service-desc">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Services;
