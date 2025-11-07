// import React from "react";
// import "./Header.css";

// function Header() {
//   return (
//     <div className="header">
//       <div className="header-contents">
//         <h2>Order your favourite food here</h2>
//         <p>
//           Lorem ipsum dolor sit, amet consectetur adipisicing elit. Praesentium,
//           vel?Lorem ipsum dolor sit amet consectetur adipisicing elit.
//           Aspernatur, doloremque!
//         </p>
//         <button>View Menu</button>
//       </div>
//     </div>
//   );
// }

// export default Header;



import headerImg from "../../assets/header.png";
import "./Header.css";

const Header = () => {
  return (
    <div
      className="header"
      style={{ backgroundImage: `url(${headerImg})`,
    backgroundSize:"cover"
    }}
    >
      <div className="header-contents">
        <h1 style={{
          color:"white"
        }}>Welcome</h1>
        <h2>Order your favourite food here</h2>
        <p style={{fontSize:"20px"}}>Taste the best from your city’s top restaurants.
Fresh flavors, fast delivery, and happiness in every bite.</p>
        <button>Explore</button>
      </div>
    </div>
  );
};
export default Header