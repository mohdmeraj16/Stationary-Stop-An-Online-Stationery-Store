// import { useContext } from "react";
// import { LuIndianRupee } from "react-icons/lu";
// import { FaCartPlus } from "react-icons/fa";
// import { FaPlusSquare } from "react-icons/fa";
// import { FaSquareMinus } from "react-icons/fa6";
// import { StoreContext } from "../Context/Storecontext";
// import Navbar from "./Navbar";
// function ProductList() {
//   const { product_list, cartItems, addToCart, removeFromCart } =
//     useContext(StoreContext);

//   return (
//     <div>
//       <Navbar />
//       <div className="container mt-5">
//         <div className="container-txt mb-5">
//           <h1>Our products</h1>
//         </div>
//         <div className="row g-3">
//           {product_list.map((product) => {
//             return (
//               <div className="col-lg-3" key={product._id}>
//                 <div className="card">
//                   <img src={product.image} className="card-img-top" alt="..." />
//                   <div className="card-body">
//                     <p className="card-text text-danger">{product.name}</p>
//                     <p className="card-text text-success">
//                       <LuIndianRupee />:{product.price}
//                     </p>
//                     <div>
//                       {!cartItems[product._id] ? (
//                         <FaCartPlus
//                           className="add-to-cart"
//                           onClick={() => addToCart(product._id)}
//                         />
//                       ) : (
//                         <div>
//                           <FaSquareMinus
//                             className="cart-icon-minus"
//                             onClick={() => removeFromCart(product._id)}
//                           />
//                           {
//                             <span className="cart-counter">
//                               {cartItems[product._id]}
//                             </span>
//                           }
//                           <FaPlusSquare
//                             className="cart-icon-plus"
//                             onClick={() => addToCart(product._id)}
//                           />
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }
// export default ProductList;


import { useContext, useState } from "react";
import { LuIndianRupee } from "react-icons/lu";
import { FaCartPlus } from "react-icons/fa";
import { FaPlusSquare } from "react-icons/fa";
import { FaSquareMinus } from "react-icons/fa6";
import { StoreContext } from "../Context/Storecontext";
import Navbar from "./Navbar";

function ProductList() {
  const { product_list, cartItems, addToCart, removeFromCart } =
    useContext(StoreContext);
  
  const [filterText, setFilterText] = useState("");
  const [sortBy, setSortBy] = useState("default");

  // Filter products based on the search text (case-insensitive)
  const filteredProducts = product_list.filter((product) =>
    product.name.toLowerCase().includes(filterText.toLowerCase())
  );

  // Sort the filtered products based on the selected sort option
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "name-asc":
        return a.name.localeCompare(b.name);
      case "name-desc":
        return b.name.localeCompare(a.name);
      default:
        return 0; // Default order (as in the original list)
    }
  });

  return (
    <div>
      <Navbar />
      <div className="container mt-5">
        <div className="container-txt mb-5">
          <h1>Our products</h1>
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Search products by name..."
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
          />
          <select
            className="form-select mb-3"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Sort by: Relevance</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
            <option value="name-desc">Name: Z to A</option>
          </select>
        </div>
        <div className="row g-3">
          {sortedProducts.map((product) => {
            return (
              <div className="col-lg-3" key={product._id}>
                <div className="card">
                  <img src={product.image} className="card-img-top" alt="..." />
                  <div className="card-body">
                    <p className="card-text text-danger">{product.name}</p>
                    <p className="card-text text-success">
                      <LuIndianRupee />:{product.price}
                    </p>
                    <div>
                      {!cartItems[product._id] ? (
                        <FaCartPlus
                          className="add-to-cart"
                          onClick={() => addToCart(product._id)}
                        />
                      ) : (
                        <div>
                          <FaSquareMinus
                            className="cart-icon-minus"
                            onClick={() => removeFromCart(product._id)}
                          />
                          {
                            <span className="cart-counter">
                              {cartItems[product._id]}
                            </span>
                          }
                          <FaPlusSquare
                            className="cart-icon-plus"
                            onClick={() => addToCart(product._id)}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ProductList;