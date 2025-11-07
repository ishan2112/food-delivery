// import React from "react";
// import "./Home.css";
// import Header from "../../components/Header/Header";
// import ExploreMenu from "../../components/ExploreMenu/ExploreMenu";
// import FoodDisplay from "../../components/FoodDisplay/FoodDisplay";
// import { useState } from "react";
// import AppDownload from "../../components/AppDownload/AppDownload";

// function Home() {
//   const [category, setCategory] = useState("All");
//   return (
//     <div>
//       <Header />
//       <ExploreMenu category={category} setCategory={setCategory} />
//       <FoodDisplay category={category} searchQuery={searchQuery} />
//       <AppDownload />
//     </div>
//   );
// }

// export default Home;


import React, { useState } from "react";
import "./Home.css";
import Header from "../../components/Header/Header";
import ExploreMenu from "../../components/ExploreMenu/ExploreMenu";
import FoodDisplay from "../../components/FoodDisplay/FoodDisplay";
import AppDownload from "../../components/AppDownload/AppDownload";

function Home({ searchQuery }) {  // ✅ Accept searchQuery as a prop
  const [category, setCategory] = useState("All");

  return (
    <div>
      <Header />
      <ExploreMenu category={category} setCategory={setCategory} />
      {/* ✅ Pass both category and searchQuery down */}
      <FoodDisplay category={category} searchQuery={searchQuery} />
      <AppDownload />
    </div>
  );
}

export default Home;
