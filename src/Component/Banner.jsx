import { NavLink } from 'react-router-dom'

function Banner() {
  return (
    <div className="banner">
      <div className="banner-text">
        <h1>Smart Stationery for Smart Minds</h1>
        <p>"Your one-stop destination for all stationery essentials — from creativity to productivity."</p>
        <div>
          <NavLink to="#" className="btn-order">Shop Now</NavLink>
        </div>
      </div>
    </div>
  )
}

export default Banner
