
import React from 'react'

// Icon images Imports
import logo from "./logo.jpeg";
import hero_img from "./hero_img.png";
import cart_icon from "./cart_icon.png";
import dropdown_icon from "./dropdown_icon.png";
import exchange_icon from "./exchange_icon.png";
import profile_icon from "./profile_icon.png";
import quality_icon from "./quality_icon.png";
import search_icon from "./search_icon.png";
import star_dull_icon from "./star_dull_icon.png";
import star_icon from "./star_icon.png";
import bin_icon from "./bin_icon.png";
import support_img from "./support_img.png";
import menu_icon from "./menu_icon.png";
import about_icon from "./about_icon.png";
import contact_icon from "./contact_icon.png";
import razorpay_logo from "./razorpay_logo.png";
import stripe_logo from "./stripe_logo.png";
import cross_icon from "./cross_icon.png";

// Women wear images
import women_wear1 from "./products/women_wear1.jpg";
import women_wear2 from "./products/women_wear2.jpg";
import women_wear3 from "./products/women_wear3.jpg";
import women_wear4 from "./products/women_wear4.jpg";
import women_wear5 from "./products/women_wear5.jpg";
import women_wear15 from "./products/women_wear15.png";
import women_wear6 from "./products/women_wear6.jpg";
import women_wear7 from "./products/women_wear7.jpg";
import women_wear8 from "./products/women_wear8.jpg";
import women_wear9 from "./products/women_wear9.jpg";
import women_wear10 from "./products/women_wear10.jpg";
import women_wear11 from "./products/women_wear11.jpg";
import women_wear12 from "./products/women_wear12.jpg";
import women_wear13 from "./products/women_wear13.jpg";
import women_wear14 from "./products/women_wear14.jpg";
import women_wear from "./products/women_wear.jpg";

import women from "./products/women.jpg";

// Men wear images
import men_wear1 from "./products/men_wear1.jpg";
import men_wear2 from "./products/men_wear2.jpg";
import men_wear3 from "./products/men_wear3.jpg";
import men_wear4 from "./products/men_wear4.jpg";
import men_wear5 from "./products/men_wear5.jpg";
import men_wear6 from "./products/men_wear6.jpg";
import mens from "./products/mens.jpg";
import men_wear from "./products/men_wear.jpg";
import men_wear7 from "./products/men_wear7.jpg"

// Kids wear images
import Kids_wear1 from "./products/Kids_wear1.jpg";
import Kids_wear2 from "./products/Kids_wear2.jpg";
import Kids_wear3 from "./products/Kids_wear3.jpg";
import Kids_wear4 from "./products/Kids_wear4.jpg";
import Kids_wear5 from "./products/Kids_wear5.jpg";
import Kids_wear6 from "./products/Kids_wear6.jpg";
import Kids_wear7 from "./products/Kids_wear7.jpg";
import Kids_wear8 from "./products/Kids_wear8.jpg";
import Kids_wear9 from "./products/Kids_wear9.jpg";
import Kids_wear10 from "./products/Kids_wear10.jpg";
import Kids_wear11 from "./products/Kids_wear11.jpg";
import Kids_wear12 from "./products/Kids_wear12.jpg";
import Kids_wear13 from "./products/Kids_wear13.jpg";
import Kids_wear14 from "./products/Kids_wear14.jpg";

  // Thinks products images
import laptops from "./products/laptops.jpg";
import laptop from "./products/laptop.jpg";
import mobile from "./products/mobile.jpg";
import collection from "./products/collection.jpg"
import collections from "./products/collections.jpg"
import women_assesery from "./products/women_assesry.jpg";

// 👉 Export all icons/images in one object
export const assets = {
  logo,
  hero_img,
  cart_icon,
  dropdown_icon,
  exchange_icon,
  profile_icon,
  quality_icon,
  search_icon,
  star_dull_icon,
  star_icon,
  bin_icon,
  support_img,
  menu_icon,
  
  about_icon,
  contact_icon,
  razorpay_logo,
  stripe_logo,
  cross_icon,
};

export const products = [
  {
    _id: "Women",
    name: "Women Fashion",
    description: "A lightweight, usually knitted, pullover shirt, close fitting",
    price: 500,
    image: [women_wear7,women_wear13,women_wear14,women_wear15,women_wear1,women_wear],
    category: "Women",
    subcategory: "Fashion",
    size: ["S","M","L","XL"],
    bestseller: 'true',
  },
  {
    _id: "Women2",
    name: "Women Dress",
    description: "A lightweight, usually knitted, pullover shirt, close fitting",
    price: 600,
    image: [ women_wear3, women_wear2,women_wear10,women_wear11,women_wear12],
    category: "Women",
    subCategory: "Dress",
    size: ["S","M","XXL"],
    bestseller: 'true',
  },
  
{
    _id: "Women3",
    name: "Women Saree ",
    description: "A lightweight, usually knitted, pullover shirt, close fitting",
    price: 800,
    image: [women_wear5,women_wear4,women_wear6,women_wear7,women_wear8,women_wear9],
    category: "Women",
    subCategory: "Saree",
    size: ["S","M","L","XL"],
    bestseller: 'true',
  }, 
  {
    _id: "Men1",
    name: "Mens Collection ",
    description: "A lightweight, usually knitted, pullover shirt, close fitting",
    price: 400,
    image: [men_wear,mens,men_wear3,men_wear7],
    category: "Men",
    subCategory: "TopWear",
    size: ["S","M","L","XL","XXL" ],
    bestseller: 'true',
  },
  {
    _id: "Men2",
    name: "Men fashsion for casule ",
    description: "A lightweight, usually knitted, pullover shirt, close fitting",
    price: 300,
    image: [men_wear1,men_wear6,men_wear4,men_wear5,men_wear2],
    category: "Men",
    subCategory: "BottamWear",
    size: ["S","M","L","XL","XXL" ],
    bestseller: 'true',
  },
  // {
  //   _id: "Men3",
  //   name: "Mens casule & Formale ",
  //   description: "A lightweight, usually knitted, pullover shirt, close fitting",
  //   price: 800,
  //   image: [],
  //   category: "Men",
  //   subCategory: "Formale",
  //   size: ["S","M","L","XL","XXL" ],
  //   bestseller: 'true',
  // },
  {
    _id: "Kids1",
    name: "Kids Collection",
    description: "A lightweight, usually knitted, pullover shirt, close fitting",
    price: 250,
    image: [Kids_wear1, Kids_wear2, Kids_wear3, Kids_wear4, Kids_wear5, Kids_wear6],
    category: "Kids",
    subCategory: "Dress",
    size: ["S","M","L","XL","XXL" ],
    bestseller: 'true',
  },
  {
    _id: "Kids2",
    name: "Kids Wear",
    description: "A lightweight, usually knitted, pullover shirt, close fitting",
    price: 350,
    image: [Kids_wear7, Kids_wear8, Kids_wear9, Kids_wear10, Kids_wear11],
    category: "Kids",
    subCategory: "TopWear",
    size: ["S","M","L","XL","XXL" ],
    bestseller: 'true',
  },
  {
    _id: "Kids3",
    name: "Kids ",
    description: "A lightweight, usually knitted, pullover shirt, close fitting",
    price: 450,
    image: [ Kids_wear12, Kids_wear14, Kids_wear13],
    category: "Kids",
    subCategory: "BottamWear",
    size: ["S","M","L","XL","XXL" ],
    bestseller: 'true',
  },
   
  {
    _id: "Thinks1",
    name: "Thinks Collection",
    description: "Make easy to daily life & work ",
    price: 850,
    image: [women_assesery,women,mobile,laptop,laptops,collection,collections],
    category: "Thinks",
    subCategory: "Accessory",
    size: ["S","M","L","XL","XXL" ],
    bestseller: 'true',
  }
]
  export const BestSellers = [
  {
    _id: 1,
    name: "Women Fashion",
    description:"bestseller products",
    price: 500,
    image: {women},   // ✅ Must exist in /public/images
    category:"BestSeller",
    subcategory:"Fashion",
    size:["S","M","L","XL","XXL" ],
    bestseller:'true',
  },
  {
    _id: 2,
    name: "Women Fashion",
    image: {laptop},   // ✅ Correct path
    price: 600
  },
  {
    _id: 3,
    name: "Men Casual & Formal",
    image: {mobile},     // ✅ Another image
    price: 800
  },
  {
    _id: 4,
    name: "Men Casual & Formal",
    image: {Kids_wear6},
    price: 400
  }
];



// 👇 Add default export for convenience
export default assets;
