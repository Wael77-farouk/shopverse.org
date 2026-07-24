import React,{useContext} from 'react';
import { assets } from '../assets/assets';
import { Link, NavLink } from 'react-router-dom';
import {ShopContext} from '../context/ShopContext'


const Navbar = () => {
  const [Visible, setVisible] = React.useState(false);
  
  const {setShowSearch, getCartCount, navigate, token, setToken, setCartItems} = useContext(ShopContext);
  
  const logout = () => {
    navigate('/login')
    localStorage.removeItem('token')
    setToken('')
    setCartItems({})
  }

  return (
    <div className="relative">
      {/* Navbar الرئيسي */}
      <div className="flex items-center justify-between py-5 font-medium">
        <Link to='/'> <img src={assets.logo} className="w-36" alt="logo" />
        </Link>
        {/* Links - مخفية على الشاشات الصغيرة */}
        <ul className="hidden sm:flex gap-5 text-sm text-gray-700">
          <NavLink to="/" className="flex flex-col items-center gap-1">
            <p>HOME</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>
          <NavLink to="/collection" className="flex flex-col items-center gap-1">
            <p>COLLECTION</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>
          <NavLink to="/routines" className="flex flex-col items-center gap-1">
            <p>ROUTINES</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>
          <NavLink to="/about" className="flex flex-col items-center gap-1">
            <p>ABOUT</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>
          <NavLink to="/contact" className="flex flex-col items-center gap-1">
            <p>CONTACT</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
          </NavLink>
        </ul>

        {/* Icons: search - profile - cart - menu */}
        <div className="flex items-center gap-6">
          <img onClick={()=>setShowSearch(true)} src={assets.search_icon} className="w-5 cursor-pointer" alt="search" />

          {/* Profile Dropdown */}
          <div className="group relative">
            <img  onClick={()=>token ? null : navigate('/login')} className="w-5 cursor-pointer" src={assets.profile_icon} alt="profile" />
            {/* Dropdown Menu */}
            {token 
            &&<div className="group-hover:block hidden absolute right-0 pt-4 w-36 bg-slate-100 text-sm">
              <div className="flex flex-col gap-2 py-3 px-5 text-gray-500">
                <p className="cursor-pointer hover:text-black">My Profile</p>
                <p onClick={()=>navigate('/orders')} className="cursor-pointer hover:text-black">Orders</p>
                <p onClick={logout} className="cursor-pointer hover:text-black">Logout</p>
              </div>
            </div>}

            
          </div>

          {/* Cart */}
          <Link to="/cart" className="relative">
            <img src={assets.cart_icon} className="w-5 min-w-5" alt="cart" />
            <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]">{getCartCount()}</p>
          </Link>

          {/* Menu Icon for Mobile */}
          <img
            onClick={() => setVisible(true)}
            src={assets.menu_icon}
            className="w-5 cursor-pointer sm:hidden"
            alt="menu"
          />
        </div>
      </div>

      {/* Sidebar Menu for Small Screens */}
      <div
        className={`fixed top-0 right-0 h-screen z-50 bg-white transition-all duration-300 ${
          Visible ? 'w-64 p-4' : 'w-0 p-0'
        } overflow-hidden shadow-lg`}
      >
        <div className="flex flex-col text-gray-600">
          <div
            onClick={() => setVisible(false)}
            className="flex items-center gap-4 p-3 cursor-pointer"
          >
            <img className="h-4 rotate-180" src={assets.dropdown_icon} alt="back" />
            <p>Back</p>
          </div>

          <NavLink to="/" onClick={() => setVisible(false)} className="p-3 hover:bg-gray-100">HOME</NavLink>
          <NavLink to="/collection" onClick={() => setVisible(false)} className="p-3 hover:bg-gray-100">COLLECTION</NavLink>
          <NavLink to="/routines" onClick={() => setVisible(false)} className="p-3 hover:bg-gray-100">ROUTINES</NavLink>
          <NavLink to="/about" onClick={() => setVisible(false)} className="p-3 hover:bg-gray-100">ABOUT</NavLink>
          <NavLink to="/contact" onClick={() => setVisible(false)} className="p-3 hover:bg-gray-100">CONTACT</NavLink>
          </div>
      </div>
    </div>
  );
};

export default Navbar;
