import React from 'react';
import { assets } from '../assets/assets';
    
   const Hero = () => {
  return (
      <div className="flex flex-col md:flex-row items-center justify-between 
                bg-gray-100 rounded-lg shadow-md max-w-6xl mx-auto p-6 md:p-10 my-8">
      <div className="text-center md:text-left max-w-md">
        <p className="text-sm uppercase tracking-widest text-gray-500">
          Our Bestsellers
        </p>
        <h2 className="text-2xl md:text-3xl font-bold mt-2">
          Latest Arrivals
        </h2>
        <button className="mt-4 px-6 py-2 bg-black text-white rounded-full hover:bg-gray-800">
          Shop Now
        </button>
      </div>
   
  {/* Hero Right Side */ }

  <div div className = "mt-6 md:mt-0 md:ml-10" >
    <img
      className="w-50 md:w-40 rounded-lg object-cover"
      src={assets.hero_img}
      alt="Bestsellers"
    />
</div>
</div>
  )
}
  

export default Hero;

// import React from 'react'
// import assets from '../assets/assets';

// const Hero = ()=>{

//   return(
// <div className="flex flex-col md:flex-row items-center justify-between 
//                 bg-gradient-to-r from-gray-100 to-gray-200 
//                 rounded-lg shadow-md max-w-5xl mx-auto p-6 md:p-8 my-8">

//   {/* Left Text */}
//   <div className="text-center md:text-left max-w-sm">
//     <p className="text-xs uppercase tracking-widest text-gray-500">
//       Our Bestsellers
//     </p>
//     <h2 className="text-2xl font-bold mt-1">
//       Latest Arrivals
//     </h2>
//     <button className="mt-3 px-6 py-2 bg-black text-white rounded-full 
//                        hover:bg-gray-800 hover:scale-105 transition">
//       Shop Now
//     </button>
//   </div>

//   {/* Right Image */}
//   <div className="mt-5 md:mt-0 md:ml-10">
//     <img
//       src={assets.hero_img}
//       alt="Bestsellers"
//       className="w-56 md:w-72 rounded-lg object-cover shadow"
//     />
//   </div>
// </div>
//   )
// }

// export default Hero;