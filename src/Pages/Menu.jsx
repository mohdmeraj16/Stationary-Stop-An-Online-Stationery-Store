// function Menu () {
//     return (
//         <div>
//             <h1>Our Menu...</h1>
//         </div>
//     )
// }
// export default Menu 

import React from "react";
import { useNavigate } from "react-router-dom";
import { FaPenFancy, FaBookOpen, FaPencilRuler } from "react-icons/fa";

function Menu() {
  const navigate = useNavigate();

  const handleOrder = () => {
    navigate("/productlist"); // Navigate to ProductList component
  };

  return (
    <div className="menu-section container py-5">
      {/* Header */}
      <h1 className="menu-title text-center mb-4">Our Stationery Collection</h1>
      <p className="menu-text text-center mb-5">
        Explore our wide range of stationery essentials — from notebooks and pens 
        to art supplies and office tools. We bring quality, creativity, and 
        organization together to make your everyday tasks easier and smarter.
      </p>

      {/* Categories Section */}
      <div className="row text-center mb-5">
        <div className="col-md-4 mb-4">
          <div className="menu-feature p-4">
            <FaPenFancy className="feature-icon" />
            <h5>Writing Instruments</h5>
            <p>Premium pens, markers, and pencils for smooth and effortless writing.</p>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="menu-feature p-4">
            <FaBookOpen className="feature-icon" />
            <h5>Notebooks & Journals</h5>
            <p>Beautifully crafted notebooks for school, work, and creative ideas.</p>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="menu-feature p-4">
            <FaPencilRuler className="feature-icon" />
            <h5>Art & Office Supplies</h5>
            <p>Everything you need to organize, create, and stay productive.</p>
          </div>
        </div>
      </div>

      {/* Order Button */}
      <div className="text-center">
        <button className="btn btn-order" onClick={handleOrder}>
          Shop Now
        </button>
      </div>
    </div>
  );
}

export default Menu;


