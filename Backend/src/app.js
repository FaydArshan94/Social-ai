const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const postRoutes = require("./routes/post.routes");
const authRoutes = require("./routes/auth.routes");

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173", // Frontend URL
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

app.use("/auth", authRoutes);

app.use("/post", postRoutes);


module.exports = app;
