import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Stories from "../components/Stories";
import FollowSuggestions from "../components/FollowSuggestions";
import CreatePostModal from "../components/CreatePostModal";

const Home = () => {
  const [showModal, setShowModal] = useState(false); // modal state

  return (
    <div className="min-h-screen home flex relative">
      {/* Sidebar passes function to open modal */}
      <Sidebar onCreatePostClick={() => setShowModal(true)} />

      {/* Center Content */}
      <div className="flex-1 p-4 max-w-2xl overflow-y-auto">
        <Stories />
        {/* Remove button here */}
      </div>

      {/* Right */}
      <FollowSuggestions />

      {/* Create Post Modal */}
      {showModal && (
        <CreatePostModal onClose={() => setShowModal(false)} />
      )}
    </div>
  );
};

export default Home;
