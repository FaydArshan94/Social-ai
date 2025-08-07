import React, { useState } from "react";
import { AiOutlinePlus, AiOutlineClose } from "react-icons/ai";
import axios from "axios";

const CreatePostModal = ({ onClose }) => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [caption, setCaption] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) return alert("Please select an image");

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("image", image);

      const res = await axios.post("http://localhost:3000/post/create", formData, {
        withCredentials: true,
      });

      setCaption(res.data.post.caption);
      alert("Post created successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Background Overlay */}
      <div
        className="fixed inset-0 bg-black/30 bg-opacity-60 z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed z-50 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
        bg-gray-900 p-6 rounded-lg w-full max-w-md shadow-lg text-white">
        
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Create Post</h2>
          <button onClick={onClose} className="text-gray-300 hover:text-white">
            <AiOutlineClose size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="cursor-pointer text-blue-400 flex items-center gap-2">
            <AiOutlinePlus />
            <span>Select an image</span>
            <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
          </label>

          {preview && (
            <img src={preview} alt="Preview" className="h-48 object-contain rounded-md" />
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-700 text-white py-2 rounded hover:bg-blue-800"
          >
            {loading ? "Uploading..." : "Upload & Generate Caption"}
          </button>
        </form>

        {caption && (
          <div className="mt-4 bg-green-900 bg-opacity-60 p-2 rounded text-green-200">
            <strong>Generated Caption:</strong>
            <p>{caption}</p>
          </div>
        )}
      </div>
    </>
  );
};

export default CreatePostModal;
