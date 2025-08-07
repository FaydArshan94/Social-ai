import React, { useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
  AiFillHome,
  AiOutlineSearch,
  AiOutlineCompass,
  AiOutlineMessage,
  AiOutlineHeart,
  AiOutlinePlusCircle,
  AiOutlineUser,
  AiOutlineLogout,
} from "react-icons/ai";

const Sidebar = ({ onCreatePostClick }) => {
  const navigate = useNavigate();
  const { setIsAuthenticated } = useAuth();
  const handleLogout = async () => {
    try {
      await axios.get("http://localhost:3000/auth/logout", {
        withCredentials: true, // Important for cookies
      });

      // Remove token from localStorage
      localStorage.removeItem("token");

      // Update auth context
      setIsAuthenticated(false);

      // Redirect to login page
      navigate("/login");
    } catch (error) {
      const msg = error.response?.data?.message;
      alert(msg || "An error occurred during logout");
      console.error("Logout error:", error);
    }
  };
  return (
    <div className="hidden lg:flex flex-col w-64 p-6 border-r border-gray-800 h-screen bg-black text-white">
      {/* Logo */}
      <h2 className="font-bold text-2xl mb-10 tracking-wide italic">
        InstaClone
      </h2>

      {/* Menu */}
      <ul className="space-y-6 text-lg font-medium">
        <li className="flex items-center gap-4 hover:text-blue-500 cursor-pointer">
          <AiFillHome size={24} /> Home
        </li>
        <li className="flex items-center gap-4 hover:text-blue-500 cursor-pointer">
          <AiOutlineSearch size={24} /> Search
        </li>
        <li className="flex items-center gap-4 hover:text-blue-500 cursor-pointer">
          <AiOutlineCompass size={24} /> Explore
        </li>
        <li className="flex items-center gap-4 hover:text-blue-500 cursor-pointer">
          <AiOutlineMessage size={24} /> Messages
        </li>
        <li className="flex items-center gap-4 hover:text-blue-500 cursor-pointer">
          <AiOutlineHeart size={24} /> Notifications
        </li>
        <li
          onClick={onCreatePostClick}
          className="flex items-center gap-4 hover:text-blue-500 cursor-pointer"
        >
          <AiOutlinePlusCircle size={24} /> Create Post
        </li>
        <li className="flex items-center gap-4 hover:text-blue-500 cursor-pointer">
          <AiOutlineUser size={24} /> Profile
        </li>
        <li
          onClick={handleLogout}
          className="flex items-center gap-4 hover:text-red-500 cursor-pointer mt-8"
        >
          <AiOutlineLogout size={24} /> Logout
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
