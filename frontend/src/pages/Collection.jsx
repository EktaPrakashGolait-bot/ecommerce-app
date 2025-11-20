import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import ProductItems from "../components/ProductItems";

const Collection = () => {
  const { products, showSearch, search } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subcategory, setSubcategory] = useState([]);
  const [sortType, setSortType] = useState("relavent");

  // ✅ Toggle Category
  const toggleCategory = (e) => {
    const value = e.target.value;
    setCategory((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  // ✅ Toggle Subcategory
  const toggleSubcategory = (e) => {
    const value = e.target.value;
    setSubcategory((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  // ✅ Filtering + Sorting
  useEffect(() => {
    let filtered = [...products];

    if (category.length > 0) {
      filtered = filtered.filter((item) => category.includes(item.category));
    }

    if (subcategory.length > 0) {
      filtered = filtered.filter((item) =>
        subcategory.includes(item.subCategory)
      );
    }

    if (showSearch && search) {
      filtered = filtered.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // ✅ Correct sorting check
    if (sortType === "low-high") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortType === "high-low") {
      filtered.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(filtered);
  }, [products, category, subcategory, sortType, showSearch, search]);

  // ✅ Render
  return (
    <div className="flex flex-col sm:flex-row gap-4 pt-10 border-t">
      {/* Filter Sidebar */}
      <div className="min-w-[200px]">
        <p
          onClick={() => setShowFilter(!showFilter)}
          className="my-4 font-semibold flex items-center cursor-pointer gap-2"
        >
          FILTERS
          <img
            className={`h-3 sm:hidden ${showFilter ? "rotate-90" : ""}`}
            src={assets.dropdown_icon}
            alt="toggle"
          />
        </p>

        {/* Category Filter */}
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${
            showFilter ? "" : "hidden"
          } sm:block`}
        >
          <p className="mb-3 text-sm font-medium">CATEGORIES</p>
          {["Men", "Women", "Kids", "Thinks"].map((cat) => (
            <label key={cat} className="flex gap-2 items-center text-sm">
              <input
                type="checkbox"
                value={cat}
                checked={category.includes(cat)}
                onChange={toggleCategory}
                className="w-3 h-3"
              />
              {cat}
            </label>
          ))}
        </div>

        {/* Subcategory Filter */}
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${
            showFilter ? "" : "hidden"
          } sm:block`}
        >
          <p className="mb-3 text-sm font-medium">SUB-CATEGORIES</p>
          {["TopWear", "Dress", "Saree", "Accessory", "BottamWear", "Fashion"].map(
            (sub) => (
              <label key={sub} className="flex gap-2 items-center text-sm">
                <input
                  type="checkbox"
                  value={sub}
                  checked={subcategory.includes(sub)}
                  onChange={toggleSubcategory}
                  className="w-3 h-3"
                />
                {sub}
              </label>
            )
          )}
        </div>
      </div>

      {/* Products Section */}
      <div className="w-full sm:base p-4">
        <div className="flex justify-between items-center mb-4">
          <Title text1="All" text2="Collection⸺" />
          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
            className="border-2 border-gray-300 text-sm px-4 py-1"
          >
            <option value="relavent">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>

        {/* ✅ Render products once per item */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
          {filteredProducts.map((item, index) => {
            const imagesArray =
              Array.isArray(item.images) && item.images.length > 0
                ? item.images
                : item.image1
                ? [item.image1]
                : ["/placeholder.jpg"];

            return (
              <ProductItems
                key={index}
                id={item._id}
                name={item.name}
                price={item.price}
                images={imagesArray}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Collection;

// import React, { useContext, useEffect, useState } from "react";
// import { ShopContext } from "../context/ShopContext";
// import { assets } from "../assets/assets";
// import Title from "../components/Title";
// import ProductItems from "../components/ProductItems";

// const Collection = () => {
//   const { products , showSearch , search} = useContext(ShopContext);  
//   const [showFilter, setShowFilter] = useState(false);
//   const [filteredProducts, setFilteredProducts] = useState([]);
//   const [category, setCategory] = useState([]);
//   const [subcategory, setSubcategory] = useState([]);
//   const [sortType, setSortType] = useState("relavent");

//   // Toggle category selection
//   const toggleCategory = (e) => {
//     const value = e.target.value;
//     setCategory(prev =>
//       prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
//     );
//   };

//   // Toggle subcategory selection
//   const toggleSubcategory = (e) => {
//     const value = e.target.value;
//     setSubcategory(prev =>
//       prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
//     );
//   };

//   // Apply filtering and sorting whenever dependencies change
//   useEffect(() => {
//     let filtered = [...products];

//     // Category filter
//     if (category.length > 0) {
//       filtered = filtered.filter(item => category.includes(item.category));
//     }

//     // Subcategory filter
//     if (subcategory.length > 0) {
//       filtered = filtered.filter(item => subcategory.includes(item.subcategory));
//     }

//     // Sorting
//     if (sortType === "Low-High") {
//       filtered.sort((a, b) => a.price - b.price);
//     } else if (sortType === "High-Low") {
//       filtered.sort((a, b) => b.price - a.price);
//     }

//     if (showSearch && search) {

//       filtered =filtered.filter(item=> item.name.toLowerCase().includes(search.toLowerCase()))
      
//     }

//     setFilteredProducts(filtered);
//   }, [products,category,subcategory,sortType,showSearch,search] );

//   return (
//     <div className="flex flex-col sm:flex-row gap-4 pt-10 border-t">
//       {/* Filter Sidebar */}
//       <div className="min-w-[200px]">
//         <p
//           onClick={() => setShowFilter(!showFilter)}
//           className="my-4 text-bold flex items-center cursor-pointer gap-2"
//         >
//           FILTERS
//           <img
//             className={`h-3 sm:hidden ${showFilter ? "rotate-90" : ""}`}
//             src={assets.dropdown_icon}
//             alt="toggle"
//           />
//         </p>

//         {/* Category Filter */}
//         <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? "" : "hidden"} sm:block`}>
//           <p className="mb-3 text-sm font-medium">CATEGORIES</p>
//           <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
//             {["Men", "Women", "Kids", "Thinks"].map((cat) => (
//               <label key={cat} className="flex gap-2 items-center">
//                 <input
//                   type="checkbox"
//                   className="w-3 h-3"
//                   value={cat}
//                   checked={category.includes(cat)}
//                   onChange={toggleCategory}
//                 />
//                 {cat}
//               </label>
//             ))}
//           </div>
//         </div>

//         {/* Subcategory Filter */}
//         <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? "" : "hidden"} sm:block`}>
//           <p className="mb-3 text-sm font-medium">SUB-CATEGORIES</p>
//           <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
//             {["TopWear", "Dress", "Saree", "Accessory","BottamWear","Fashion" ].map((sub) => (
//               <label key={sub} className="flex gap-2 items-center">
//                 <input
//                   type="checkbox"
//                   className="w-3 h-3"
//                   value={sub}
//                   checked={subcategory.includes(sub)}
//                   onChange={toggleSubcategory}
//                 />
//                 {sub}
//               </label>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Products Grid */}
//       <div className="w-full sm:w-3/4 p-4">
//         <div className="flex justify-between items-center mb-4">
//           <Title text1={"All"} text2={"-Collection"} />

//           <select
//             value={sortType}
//             onChange={(e) => setSortType(e.target.value)}
//             className="border-2 border-gray-300 text-sm px-4 py-1"
//           >
//             <option value="relavent">Sort by: Relavent</option>
//             <option value="low-high">Sort by: Low to High</option>
//             <option value="high-low">Sort by: High to Low</option>
//           </select>
//         </div>

//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
//           {filteredProducts.map((item, index) =>
//             Array.isArray(item.images) ? (
//               item.images.map((img, i) => (
//                 <ProductItems
//                   key={`${index}-${i}`}
//                   id={item._id}
//                   name={item.name}
//                   images={img}
//                   // images={item.image1?item.image1:"/placeholder.jpg"}
//                   price={item.price}
//                 />
//               ))
//             ) : (
//               <ProductItems
//                 key={index}
//                 id={item._id}
//                 name={item.name}                
//                 price={item.price}
//                 images={item.image1?item.image1:"/placeholder.jpg"}
//               />
//             )
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Collection;

