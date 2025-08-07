const { GoogleGenerativeAI } = require("@google/generative-ai");
const axios = require("axios");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function generateCaptionFromImage(imageUrl) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // 1. Convert image to base64
    const imageBuffer = await axios.get(imageUrl, { responseType: "arraybuffer" });
    const base64Image = Buffer.from(imageBuffer.data).toString("base64");

    // 2. Generate content using Gemini
    const result = await model.generateContent([
      {
        inlineData: {
          mimeType: "image/jpeg", // or image/png depending on input
          data: base64Image,
        },
      },
      {
        text:
          "You are a creative social media expert. Write a short, funny or trendy and short Instagram caption with emojis and hashtags for this image. give only caption not your message ",
      },
    ]);

    const response = await result.response;
    const caption = response.text();

    return caption;
  } catch (error) {
    console.error("Gemini caption generation failed:", error.message);
    return "Couldn't generate caption.";
  }
}

module.exports = generateCaptionFromImage;
