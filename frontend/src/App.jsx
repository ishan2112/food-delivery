// // import React, { useState } from "react";
// // import Navbar from "./components/Navbar/Navbar.jsx";
// // import { Route, Routes } from "react-router-dom";
// // import Home from "./pages/Home/Home.jsx";
// // import Cart from "./pages/Cart/Cart.jsx";
// // import PlaceOrder from "./pages/PlaceOrder/PlaceOrder.jsx";
// // import Footer from "./components/Footer/Footer.jsx";
// // import LoginPopup from "./components/LoginPopup/LoginPopup.jsx";
// // import Verify from "./pages/Verify/Verify.jsx";
// // import MyOrder from "./pages/MyOrder/MyOrder.jsx";

// // function App() {
// //   const [showLogin, setShowLogin] = useState(false);

// //   return (
// //     <>
// //       {showLogin ? <LoginPopup setShowLogin={setShowLogin} /> : <></>}
// //       <div className="app">
// //         <Navbar setShowLogin={setShowLogin} />
// //           <Navbar onSearch={setSearchQuery} />
// //       <FoodDisplay searchQuery={searchQuery} />
// //         <Routes>
// //           <Route path="/" element={<Home />} />
// //           <Route path="/cart" element={<Cart />} />
// //           <Route path="/order" element={<PlaceOrder />} />
// //           <Route path="/verify" element={<Verify />} />
// //           <Route path="/myorders" element={<MyOrder />} />
// //         </Routes>
// //       </div>
// //       <Footer />
// //     </>
// //   );
// // }

// // export default App;


// import React, { useState } from "react";
// import Navbar from "./components/Navbar/Navbar.jsx";
// import { Route, Routes } from "react-router-dom";
// import Home from "./pages/Home/Home.jsx";
// import Cart from "./pages/Cart/Cart.jsx";
// import PlaceOrder from "./pages/PlaceOrder/PlaceOrder.jsx";
// import Footer from "./components/Footer/Footer.jsx";
// import LoginPopup from "./components/LoginPopup/LoginPopup.jsx";
// import Verify from "./pages/Verify/Verify.jsx";
// import MyOrder from "./pages/MyOrder/MyOrder.jsx";
// import FoodDisplay from "./components/FoodDisplay/FoodDisplay.jsx"; // ✅ import if not already

// function App() {
//   const [showLogin, setShowLogin] = useState(false);
//   const [searchQuery, setSearchQuery] = useState(""); // ✅ for search

//   return (
//     <>
//       {showLogin && <LoginPopup setShowLogin={setShowLogin} />}
//       <div className="app">
//         {/* ✅ Pass search handler to Navbar */}
//         <Navbar setShowLogin={setShowLogin} onSearch={setSearchQuery} />
//   <FoodDisplay searchQuery={searchQuery} />
//         <Routes>
//           {/* ✅ Pass searchQuery to Home page */}
//           <Route path="/" element={<Home searchQuery={searchQuery} />} />
//           <Route path="/cart" element={<Cart />} />
//           <Route path="/order" element={<PlaceOrder />} />
//           <Route path="/verify" element={<Verify />} />
//           <Route path="/myorders" element={<MyOrder />} />
//         </Routes>
//       </div>
//       <Footer />
//     </>
//   );
// }

// export default App;



import React, { useState } from "react";
import Navbar from "./components/Navbar/Navbar.jsx";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home.jsx";
import Cart from "./pages/Cart/Cart.jsx";
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder.jsx";
import Footer from "./components/Footer/Footer.jsx";
import LoginPopup from "./components/LoginPopup/LoginPopup.jsx";
import Verify from "./pages/Verify/Verify.jsx";
import MyOrder from "./pages/MyOrder/MyOrder.jsx";
// import FoodDisplay from "./components/FoodDisplay/FoodDisplay.jsx";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <>
      {showLogin && <LoginPopup setShowLogin={setShowLogin} />}
      <div className="app">
        {/* Navbar passes search updates to App */}
        <Navbar setShowLogin={setShowLogin} onSearch={setSearchQuery} />

        {/* Display filtered foods */}
        {/* <FoodDisplay searchQuery={searchQuery} /> */}

        <Routes>
          <Route path="/" element={<Home searchQuery={searchQuery} />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/myorders" element={<MyOrder />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}

export default App;
