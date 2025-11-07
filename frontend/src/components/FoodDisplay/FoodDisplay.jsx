// import React, { useContext } from "react"; //context data ko use karna ka liya. use context aapka component ka andar hoga bhar nhi

// import "./FoodDisplay.css";
// import { StoreContext } from "../../context/StoreContext";
// import FoodItem from "../FoodItem/FoodItem"; //Import every food item from Fooditem component

// function FoodDisplay({ category }) {
//   const { food_list } = useContext(StoreContext);
//   return (
//     <div className="food-display" id="food-display">
//       <h2>Top Dishes near you</h2>
//       <div className="food-display-list">
//         {food_list.map((item, index) => {
//           if (category === "All" || category === item.category) {
//             return (
//               <FoodItem
//                 key={index}
//                 id={item._id}
//                 name={item.name}
//                 description={item.description}
//                 price={item.price}
//                 image={item.image}
//               />
//             );
//           }
//         })}
//       </div>
//     </div>
//   );
// }

// export default FoodDisplay;


// import React, { useContext } from "react";
// import FoodItem from "../FoodItem/FoodItem";
// import "./FoodDisplay.css";
// import { StoreContext } from "../../context/StoreContext";

// function FoodDisplay({ searchQuery }) {
//   const { food_list } = useContext(StoreContext);

//   // Filter food items based on search text (name + description)
//   const filteredFood = food_list.filter((item) =>
//     `${item.name} ${item.description}`
//       .toLowerCase()
//       .includes(searchQuery.toLowerCase())
//   );

//   return (
//     <div className="food-display">
//       {filteredFood.length > 0 ? (
//         filteredFood.map((item) => (
//           <FoodItem
//             key={item._id}
//             id={item._id}
//             name={item.name}
//             price={item.price}
//             description={item.description}
//             image={item.image}
//           />
//         ))
//       ) : (
//         <p className="no-results">No items found</p>
//       )}
//     </div>
//   );
// }

// export default FoodDisplay;


import React, { useContext } from "react";
import "./FoodDisplay.css";
import { StoreContext } from "../../context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";

function FoodDisplay({ searchQuery = "" }) {
  const { food_list } = useContext(StoreContext);

  // ✅ Handle loading state safely
  if (!food_list || food_list.length === 0) {
    return <p style={{ textAlign: "center" }}>Loading menu...</p>;
  }

  // ✅ Safely filter items
  const filteredItems = food_list.filter((item) => {
    if (!item || !item.name) return false;
    return item.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="food-display" id="food-display">
      <h2>Our Menu</h2>
      <div className="food-display-list">
        {filteredItems.length > 0 ? (
          filteredItems.map((item, index) => (
            <FoodItem
              key={index}
              id={item._id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
            />
          ))
        ) : (
          <p style={{ textAlign: "center", marginTop: "20px" }}>
            No food items found for "<b>{searchQuery}</b>"
          </p>
        )}
      </div>
    </div>
  );
}

export default FoodDisplay;
