import React, { useContext, useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import assets from "../assets/assets";
import RelatedProducts from "../components/RelatedProducts";

const Products = () => {
  const { productId } = useParams();
  const { products, currency ,addToCart} = useContext(ShopContext);

  const [productsData, setProductsData] = useState(null);
  const [images, setImages] = useState("");
  const [sizes, setSizes] = useState("");

  // ✅ Fetch product data when productId or products change
  useEffect(() => {
    const foundProduct = products.find((item) => item._id === productId);
    if (foundProduct) {
      setProductsData(foundProduct);
      setImages(foundProduct.images[0]);
      console.log("Product Found:", foundProduct);
    }
  }, [productId, products]);

  if (!productsData) {
    return <div className="opacity-0">Loading...</div>;
  }

  return (
    <div className="border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100">
      {/* Product Data */}
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
        {/* Product Images */}
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          <div className="flex-1 sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full">
            {productsData.images.map((item,index) => (
              <img
                src={item}
                key={index}
                className="w-[10%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer"
                alt=""
                onClick={() => setImages(item)} // ✅ update selected image
              />
            ))}
          </div>

          {/* Main Image */}
          <div className="w-1/2 sm:w-[80%]">
            <img className="w-1/2 h-15" src={images} alt="" />
          </div>
        </div>
        {/* Product Info*/}
        <div className="flex-1">
          <h1 className="font-medium text-2xl mt-2">{productsData.name}</h1>
          <div className="flex item-center gap-1 mt-2">
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_dull_icon} alt="" className="w-3 5" />
            <p className="pl-2">(122)</p>
          </div>
          <p className="mt-5 text-3xl font-medium">
            {currency}
            {productsData.price}
          </p>
          <p className="mt-5 text-gray-500 md:w-4/5">
            {productsData.description}
          </p>
          <div className="flex flex-col gap-4 my-8">
            <p>Select Sizes</p>
            <div className="flex gap-2">
              {productsData?.sizes?.map((item, index) => (
                <button
                  onClick={() => setSizes(item)}
                  className={`border py-2 px-4 bg-gray-100 ${
                    item === sizes ? "border-orange-500 " : ""
                  }`}
                  key={index}
                >
                  {item}
                </button>
              )) || <p>No Size available</p>}
              
            </div>
          </div>
          <button onClick={()=>addToCart(productsData._id,sizes)} className="bg-black text-white px-8 py-3 text-sm active:bg-gray-700">
            ADD TO CART
          </button>
          <hr className="mt-8 sm:w-4/5" />
          <div className="text-sm text-gray-500 mt-5 flex flex-colgap-1"></div>
          <p>100% original Products.</p>
          <p>Cash On Delivery Available on This Product.</p>
          <p>Easy return & Exchange policy Available with in the 7 days.</p>
        </div>
      </div>
      {/*-----Description & Review Section------*/}
      <div className="mt-20">
        <div className="flex">
          <b className="border px-5 py-3 text-sm">Description</b>
          <p className="border px-5 py-3 text-sm">Review(122) </p>
        </div>
        <div className="flex flex-col gap-4 border px-6 py-6 text-sm tex-gray-500">
          <p>
            Shuble is a modern e-Commerce mobile app designed for seamless
            online shopping, focusing on clothing and fashion accessories. It
            offers a user-friendly interface, personalized recommendations, and
            secure payment options to enhance the shopping experience.
          </p>
          <p>
            Dipa Inhouse is a design and development agency providing high
            quality services that help finding solutions with an intuitive
            approach that meet user’s business goal.
          </p>
        </div>
      </div>
      {/*-------RelatedProducts------*/}

      <RelatedProducts category={productsData.category} subCategory={productsData.subCategory}/>
    </div>
  );
};

export default Products;
