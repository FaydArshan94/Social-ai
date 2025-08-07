import React from "react";
import { useAuth } from "../context/AuthContext";

const suggestions = [
  {
    username: "akib._.ar",
    note: "Suggested for you",
    img: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    username: "gunjan81188",
    note: "Suggested for you",
    img: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    username: "own_zayna",
    note: "Suggested for you",
    img: "https://randomuser.me/api/portraits/women/25.jpg",
  },
  {
    username: "ahilrock99",
    note: "Suggested for you",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    username: "vishh__2.1",
    note: "Followed by rodriguesxavier",
    img: "https://randomuser.me/api/portraits/men/90.jpg",
  },
];

const FollowSuggestions = () => {
    const { user } = useAuth();
    console.log(user);
    
  return (
    <div className="w-full max-w-sm text-sm  hidden lg:block pl-20 pt-8">
      {/* Current user */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <img
            src="https://randomuser.me/api/portraits/men/1.jpg"
            alt="its_fayd"
            className="w-10 h-10 rounded-full"
          />
          <div className="ml-3">
            <p className="font-semibold text-white leading-none">{user?.username}</p>
            <p className="text-xs">Fayd.studio</p>
          </div>
        </div>
        <button className="text-blue-500 text-xs font-semibold hover:underline">
          Switch
        </button>
      </div>

      {/* Suggestions Header */}
      <div className="flex justify-between mb-3">
        <p className="text-gray-400 font-semibold text-sm">Suggested for you</p>
        <button className="text-white text-xs font-semibold hover:underline">
          See All
        </button>
      </div>

      {/* Suggested Users */}
      <div className="space-y-4">
        {suggestions.map((user, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center">
              <img
                src={user.img}
                alt={user.username}
                className="w-9 h-9 rounded-full"
              />
              <div className="ml-3">
                <p className="text-white font-medium text-sm leading-none">
                  {user.username}
                </p>
                <p className="text-gray-400 text-xs">{user.note}</p>
              </div>
            </div>
            <button className="text-blue-500 text-xs font-semibold hover:underline">
              Follow
            </button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="text-[10px] text-gray-500 mt-6 leading-relaxed">
        <p>About · Help · Press · API · Jobs · Privacy · Terms</p>
        <p>Locations · Language · Meta Verified</p>
        <p className="mt-2 text-[9px]">© 2025 INSTAGRAM FROM META</p>
      </div>
    </div>
  );
};

export default FollowSuggestions;
