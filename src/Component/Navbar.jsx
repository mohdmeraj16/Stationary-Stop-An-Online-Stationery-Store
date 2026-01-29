import { NavLink, useNavigate } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

function Navbar() {
  const navigate = useNavigate()
  return (
    <nav className="navbar fixed-top navbar-expand-lg navbar-light bg-light">
        <NavLink className="navbar-brand" to="/" 
            style={{
                fontFamily: '"Cedarville Cursive", cursive'
            }} >
            StationaryStop
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div className="navbar-nav ms-auto">
            <NavLink className="nav-link-s" to="/">
              <input type="text" placeholder="search..." />
            </NavLink>
            <NavLink className="nav-link" to="/">
              Home
            </NavLink>
            <NavLink className="nav-link" to="/services">
              Services
            </NavLink>
            <NavLink className="nav-link" to="/contact">
              Contact
            </NavLink>
            <NavLink className="nav-link" to="/about">
              About
            </NavLink>
            {/* <button onClick={()=>navigate("/cart")} className='btn btn-primary px-3'>Cart</button> */}
            <button
            onClick={() => navigate("/cart")}
            className="btn btn-outline-primary px-3 me-2"
            style={{ display: "flex", alignItems: "center", gap: "6px" }}
          >
            <FaShoppingCart />
            <span>Cart</span>
          </button>
          </div>
        </div>
    </nav>
  );
}

export default Navbar;
