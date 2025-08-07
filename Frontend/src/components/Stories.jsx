import React from "react";

// const dummyStories = Array.from({ length: 8 }, (_, i) => `user${i + 1}`);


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
const Stories = () => {
  return (
    <div className="  rounded-md p-4 mb-6">
      <div className="story flex space-x-4 overflow-x-auto ">
        {suggestions.map((user, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[4px]">
               <img
                src={user.img}
                alt={user.username}
                className="w-full h-full rounded-full"
              />
            </div>
            <p className="text-xs mt-1">{user.username}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stories;


