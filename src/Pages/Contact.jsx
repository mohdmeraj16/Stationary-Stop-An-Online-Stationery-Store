// function Contact () {
//     return (
//         <div>
//             <h1>Contact page...</h1>
//         </div>
//     )
// }
// export default Contact;




import React from "react";

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import Navbar from "../Component/Navbar";

function Contact() {
  return (
    <div>
      <Navbar />
      <div className="contact-section container py-5">
        <div className="text-center mb-5">
          <h1 className="contact-title">Get in Touch</h1>
          <p className="contact-subtitle">
            Have questions or need support? We'd love to hear from you!
          </p>
        </div>

        <div className="row g-4">
          <div className="col-lg-5">
            <div className="contact-info">
              <h3>Contact Information</h3>
              <p className="text-muted">
                Feel free to reach out to us anytime — we’ll respond as soon as we can.
              </p>

              <div className="info-item">
                <FaMapMarkerAlt className="info-icon" />
                <span>sector-29, Chandigarh</span>
              </div>

              <div className="info-item">
                <FaPhoneAlt className="info-icon" />
                <span>+911234567890</span>
              </div>

              <div className="info-item">
                <FaEnvelope className="info-icon" />
                <span>info@baker.com</span>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <form className="contact-form">
              <div className="row">
                <div className="col-md-6 mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your Name"
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Your Email"
                    required
                  />
                </div>
              </div>
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Subject"
                />
              </div>
              <div className="mb-3">
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Your Message"
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-100">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
