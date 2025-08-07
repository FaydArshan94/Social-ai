const imagekit = require("../utils/imagekit");
const generateCaptionFromImage = require("../utils/gemini");
const PostModel = require("../models/post.model");


const createPost = async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Upload to ImageKit
    const uploaded = await imagekit.upload({
      file: file.buffer,
      fileName: file.originalname,
      folder: "/Social-ai",
    });

    // Generate caption from Gemini
    const caption = await generateCaptionFromImage(uploaded.url);

    // Save post in DB (You need to create a Post model yourself)
    const post = await PostModel.create({ caption, image: uploaded.url });

    res.status(201).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    console.error("Create post error:", error);
    res
      .status(500)
      .json({ message: "Something went wrong", error: error.message });
  }
};

module.exports = { createPost };
