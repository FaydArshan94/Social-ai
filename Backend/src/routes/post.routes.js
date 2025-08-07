const express = require("express");
const multer = require("multer");
const { createPost } = require("../controllers/post.controllers");


const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post("/create", upload.single("image"), createPost);

module.exports = router;
