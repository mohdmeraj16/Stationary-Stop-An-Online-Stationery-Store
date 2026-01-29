// function Footer(){
//     return(
//         <div className="bg-dark text-white text-center py-3 mt-5">
//             <p>copyright@2025 <span className="fw-bold">Baker</span></p>
//         </div>
//     )
// }
// export default Footer




import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer bg-dark text-white mt-5">
      <div className="container py-4">
        <div className="row text-center text-md-start">
          
          {/* About */}
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold text-warning">Stationery Stop</h5>
            <p>
              Your one-stop destination for all stationery essentials — from pens 
              and notebooks to art and office supplies. ✏️📖
            </p>
          </div>

          {/* Links */}
          <div className="col-md-4 mb-3">
            <h6 className="fw-bold text-warning mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="footer-link">Home</a></li>
              <li><a href="#" className="footer-link">Shop</a></li>
              <li><a href="#" className="footer-link">About</a></li>
              <li><a href="#" className="footer-link">Contact</a></li>
            </ul>
          </div>

          {/* Follow Us */}
          <div className="col-md-4 mb-3 text-center">
            <h6 className="fw-bold text-warning mb-2">Follow Us</h6>
            <div className="social-icons-container">
              <a href="#" className="social-icon"><FaFacebookF /></a>
              <a href="#" className="social-icon"><FaInstagram /></a>
              <a href="#" className="social-icon"><FaTwitter /></a>
            </div>
          </div>

        </div>

        <hr className="text-secondary" />
        <p className="mb-0 small text-center">
          © 2025 <span className="fw-bold">Stationery Stop</span> | All Rights Reserved
        </p>
      </div>
    </footer>
  );
}

export default Footer;
