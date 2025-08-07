import React from "react";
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
  return (
    <div className="hidden lg:flex flex-col w-64 p-6 border-r border-gray-800 h-screen bg-black text-white">
      <h2 className="font-bold text-2xl mb-10 tracking-wide italic">InstaClone</h2>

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

        {/* 👇 Your Create Post Trigger */}
        <li
          className="flex items-center gap-4 hover:text-blue-500 cursor-pointer"
          onClick={onCreatePostClick}
        >
          <AiOutlinePlusCircle size={24} /> Create Post
        </li>

        <li className="flex items-center gap-4 hover:text-blue-500 cursor-pointer">
          <AiOutlineUser size={24} /> Profile
        </li>
        <li className="flex items-center gap-4 hover:text-red-500 cursor-pointer mt-8">
          <AiOutlineLogout size={24} /> Logout
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
