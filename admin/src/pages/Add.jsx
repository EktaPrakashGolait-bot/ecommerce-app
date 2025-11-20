import React, { useState } from "react";
import Login from "../component/Login";
import assets from "../assets/assets";
import axios from "axios";

import { toast } from "react-toastify";
import  backendUrl  from "../config";

const Add = ({ token }) => {
  const [images, setImages] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("TopWear");
  const [sizes, setSizes] = useState([]);
  const [bestSeller, setBestSeller] = useState('');

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("category", category);      
      formData.append("subCategory", subCategory);
      formData.append("sizes", JSON.stringify(sizes));
      formData.append("price", price);
      formData.append("bestSeller", bestSeller);      
      images && formData.append("images", images);      
     
      console.log("🧾 Sending Product Data:");
      for (let [key, value] of formData.entries()) {
        console.log(key, value);
      }

      const response = await axios.post(
        backendUrl + '/api/products/add',
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`, // ✅ correct key + format
          },
        }
          ); 
      if (response.data.success){
      toast.success(response.data.message)
    setName('')
    setDescription('')   
    setImages(false)
    setPrice('')
    setSizes('')
      }else{
        toast.error(response.data.message)
      }

    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col w-full items-starts cursor-pointer gap-3"
    >
     <div>
        <p className="mb-2">Upload Image</p>
        <div className="flex gap-2">
          <label htmlFor="images">
            <img
              className="w-10"
              src={!images ? assets.upload_area : URL.createObjectURL(images)}
              alt=""
            />
            <input
              onChange={(e) => {
                setImages(e.target.files[0]);
              }}
              type="file"
              id="images"
              hidden
            />
          </label>
        </div>
      </div>       
      <div className="w-full">
        <p className="mb-2">Product-Name</p>
        <input
          onChange={(e) => setName(e.target.value)}
          value={name}
          className="w-full max-w-[500px] px-3 py-2"
          type="text"
          placeholder="Write Here"
          required
        />
      </div>
      <div className="w-full">
        <p className="mb-2">Product-Description</p>
        <textarea
          onChange={(e) => setDescription(e.target.value)}
          value={description}
          className="w-full max-w-[500px] px-3 py-2"
          type="text"
          placeholder="Write Content Here"
          required
        />
      </div>
      <div className="flex flex-col sm:flex-row gap-2 w-full sm:gap-8">
        <div>
          <p className="mb-2">Product-Category</p>
          <select
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2"
          >
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
            <option value="Thinks">Thinks</option>
          </select>
        </div>
        <div>
          <p className="mb-2">Product-SubCategory</p>
          <select
            onChange={(e) => setSubCategory(e.target.value)}
            className="w-full px-3 py-2"
          >
            <option value="TopWear">TopWear</option>
            <option value="Dress">Dress</option>
            <option value="Saree">Saree</option>
            <option value="Accessory">Accessory</option>
            <option value="BottomWear">BottamWear</option>
            <option value="Fashion">Fashion</option>
          </select>
        </div>
        <div>
          <p className="mb-2">Product-Price</p>
          <input
            onChange={(e) => setPrice(e.target.value)}
            value={price}
            className="w-full px-3 py-2 sm:w-[120px]"
            type="number"
            placeholder="0"
          />
        </div>
      </div>
      <div>
        <p className="mb-2">Product Sizes</p>
        <div className="flex gap-3 ">
          <div
            onClick={() =>
              setSizes(prev =>
                prev.includes("S")
                  ? prev.filter(item => item !== "S")
                  : [...prev, "S"]
              )
            }
          >
            <p
              className={`${
                sizes.includes("S") ? "bg-green-600" : "bg-slate-200"
              } px-3 py-1 hover:bg-slate-600 cursor-pointer text-black `}
            >
              S
            </p>
          </div>
          <div
            onClick={() =>
              setSizes(prev =>
                prev.includes("M")
                  ? prev.filter(item => item !== "M")
                  : [...prev, "M"]
              )
            }
          >
            <p
              className={`${
                sizes.includes("M") ? "bg-green-600" : "bg-slate-200"
              } px-3 py-1  hover:bg-slate-600 cursor-pointer text-black `}
            >
              M
            </p>
          </div>
          <div
            onClick={() =>
              setSizes(prev =>
                prev.includes("L")
                  ? prev.filter(item => item !== "L")
                  : [...prev, "L"]
              )
            }
          >
            <p
              className={`${
                sizes.includes("L") ? "bg-green-600" : "bg-slate-200"
              } px-3 py-1 hover:bg-slate-600 cursor-pointer text-black `}
            >
              L
            </p>
          </div>
          <div
            onClick={() =>
              setSizes(prev =>
                prev.includes("XL")
                  ? prev.filter(item => item !== "XL")
                  : [...prev, "XL"]
              )
            }
          >
            <p
              className={`${
                sizes.includes("XL") ? "bg-green-600" : "bg-slate-200"
              } px-3 py-1  hover:bg-slate-600 cursor-pointer text-black `}
            >
             XL
            </p>
          </div>
          <div
            onClick={() =>
              setSizes(prev =>
                prev.includes("XXL")
                  ? prev.filter(item => item !== "XXL")
                  : [...prev, "XXL"]
              )
            }
          >
            <p
              className={`${
                sizes.includes("XXL") ? "bg-green-600" : "bg-slate-200"
              } px-3 py-1  hover:bg-slate-600 cursor-pointer text-black `}
            >
              XXL
            </p>
          </div>
        </div>
      </div>
      <div className="flex gap-2 mt-2">
        <input
          onChange={() => setBestSeller(prev => !prev)}
          checked={bestSeller}
          type="checkbox"
          id="bestSeller"
        />
        <label className="cursor-pointer" htmlFor="bestSeller">
          Add to BestSeller
        </label>
      </div>
      <button type="Submit" className="w-28 py-2 mt-4 bg-black text-white">
        ADD
      </button>
    </form>
  );
};

export default Add;
