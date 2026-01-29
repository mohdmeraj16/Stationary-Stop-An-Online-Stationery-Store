import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Services from "./Pages/Services";
import Contact from "./Pages/Contact";
import Order from "./Pages/Order";
import Cart from "./Pages/Cart";
import ProductList from "./Component/Productlist";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/Services" element={<Services/>}/>
        <Route path="/Contact" element={<Contact/>}/>
        <Route path="/cart" element={<Cart/>}/>        
        <Route path="/Order" element={<Order />}/>
        <Route path="/productlist" element={<ProductList />} />
      </Routes>
    </div>
    );
}

export default App;