import React from "react";
import { FaHeadset } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Contactus() {
  const navigate = useNavigate();

  const handleContact = () => {
    navigate("/contact"); // Navigate to Contact page
  };

  return (
    <div className="container callUs mt-5 py-5">
      <div className="container-txt text-center mb-5">
        <h1>Contact Us</h1>
        <p>Have a question, bulk order, or feedback? We’d love to hear from you!</p>
      </div>

      <div className="row align-items-center text-center text-lg-start">
        <div className="col-lg-6 mb-3 mb-lg-0">
          <h5 className="callus-title">
            Your Trusted Stationery Store <br /> In Your City
          </h5>
          <p className="callus-text">
            Whether you're a student, artist, or professional — we're here to 
            help you find the perfect stationery for your needs. Reach out anytime!
          </p>
        </div>

        <div className="col-lg-6">
          <h5 className="callus-number">
            <FaHeadset className="headset-icon" />
            <br />
            Call Us <br /> +91 98765 43210
          </h5>
          <button className="contact-btn" onClick={handleContact}>
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
}

export default Contactus;
