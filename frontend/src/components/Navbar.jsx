import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
  const [visible, setVisible] = useState(false);

  const {setShowSearch,getCartCount,navigate,token,setToken,setCartItems} = useContext(ShopContext)
  
  const logout = ()=>{
    navigate('/login')
    localStorage.removeItem('token')
    setToken('')
    setCartItems({})
    
  }
  return (
    <div className="fixed top-0 left-0 right-0 z-50 w-full flex items-center justify-between px-6 py-3 shadow-md bg-gray-900">
      {/* Left Logo */}
      <Link to="/">
        <img src={assets.logo} className="w-36 h-8 object-contain" alt="Logo"/>
      </Link>

      {/* Middle Links */}
      <ul className="hidden sm:flex gap-5 text-sm text-white">
        <li>
          <NavLink to="/" className="hover:text-gray-300">
            HOME
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className="hover:text-gray-300">
            ABOUT
          </NavLink>
        </li>
        <li>
          <NavLink to="/collection" className="hover:text-gray-300">
            COLLECTION
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className="hover:text-gray-300">
            CONTACT
          </NavLink>
        </li>
      </ul>

      {/* Right Icons */}

      <div className="flex items-center gap-6">
        {/* Search */}

        <img onClick={()=> setShowSearch(true)}
          src={assets.search_icon}
          className="cursor-pointer w-6 h-6 invert" // white banane ke liye invert
          alt="search"
        />

        {/* Profile Dropdown */}

        <div className="group relative">
          <img onClick={()=> token ? null : navigate ('/login')}
            className="cursor-pointer w-6 h-6 invert"
            src={assets.profile_icon}
            alt="profile"
          />
          {/*DropDown Menu*/}
          {token && 
          <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-4">
            <div className="flex flex-col gap-3 w-36 py-4 px-5 bg-slate-100 text-gray-600 rounded shadow">
              <p className="cursor-pointer hover:text-black">My Profile</p>
              <p onClick={()=>navigate('/orders')}className="cursor-pointer hover:text-black">Orders</p>
              <p onClick={logout} className="cursor-pointer hover:text-black">Logout</p>
            </div>
          </div>
          }
        </div>

        {/* Cart */}

        <Link to="/cart" className="relative">
          <img src={assets.cart_icon} className="w-6" alt="cart" />
          <p className="absolute right-[-6px] bottom-[-6px] w-4 text-center leading-4 bg-gray-600 text-white aspect-square rounded-full text-[8px]">{getCartCount()}</p>
        </Link>

        {/* Menu for small screens */}

        <img
          onClick={() => setVisible(true)}
          src={assets.menu_icon}
          className="w-6 h-6 cursor-pointer sm:flex"
          alt="menu"
        />
      </div>

      {/* Sidebar Menu (mobile) */}

      <div
        className={`fixed top-0 right-0 h-full shadow-lg bg-white transition-all duration-300 z-50 ${
          visible ? "w-2/4" : "w-0"
        }`}
      >
        {/* Show content only when visible */}
        <div className="flex flex-col  p-6 gap-6">
          {/* Menu Links */}
          <div className="flex flex-col text-gray-600">
            <div
              onClick={() => setVisible(false)}
              className="flex item-center gap-4 p-3 cursor-pointer"
            >
              <img
                className="h-7 rotate-90"
                src={assets.dropdown_icon}
                alt=""
              />
              <p>Back</p>
            </div>
          </div>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/"
          >
            HOME
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/about"
          >
            ABOUT
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/collection"
          >
            COLLECTION
          </NavLink>
          <NavLink
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/contact"
          >
            CONTACT
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
