import { VscWorkspaceTrusted } from "react-icons/vsc";
import { FaRegUser, FaPenFancy } from "react-icons/fa";
import { RiBook2Line } from "react-icons/ri";
import { SlBasket } from "react-icons/sl";

function OurFeatures() {
  return (
    <div className="container mt-5">
      <div className="text-center mb-4">
        <h1>Our Features</h1>
        <p className="text-muted">
          We take pride in offering high-quality stationery, a dedicated team, 
          and a seamless shopping experience for students and professionals alike.
        </p>
      </div>

      <div className="row">
        <div className="col-lg-3 col-md-6 mb-4">
          <div className="card-features">
            <VscWorkspaceTrusted className="icon-features" />
            <h6>10+</h6>
            <p>Years of Trusted Service</p>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 mb-4">
          <div className="card-features">
            <FaRegUser className="icon-features" />
            <h6>25+</h6>
            <p>Dedicated Team Members</p>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 mb-4">
          <div className="card-features">
            <RiBook2Line className="icon-features" />
            <h6>500+</h6>
            <p>Stationery Products</p>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 mb-4">
          <div className="card-features">
            <SlBasket className="icon-features" />
            <h6>1000+</h6>
            <p>Happy Customers Daily</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OurFeatures;
