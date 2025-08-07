const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

async function registerController(req, res) {
  const { username, password } = req.body;
  const isUserExist = await userModel.findOne({
    username,
  });

  if (isUserExist) {
    return res.status(400).json({
      message: "User already exists",
    });
  }

  // const hashedPassword = await bcrypt.hash(password, 10)

  const user = await userModel.create({
    username,
    password,
  });

  const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET);

  res.cookie("token", token);

  return res.status(201).json({
    message: "User registered successfully",
    user,
  });
}

async function loginController(req, res) {
  const { username, password } = req.body;

  const user = await userModel.findOne({ username });

  // Case 1: User doesn't exist
  if (!user) {
    return res.status(404).json({
      message: "User not registered. Please sign up first.",
    });
  }

  // Case 2: Password is incorrect
  const isPasswordValid = user.password === password;

  if (!isPasswordValid) {
    return res.status(401).json({
      message: "Incorrect password. Please try again.",
    });
  }

  const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET);

  res.cookie("token", token);

  return res.status(200).json({
    message: "User logged in successfully",
    user,
    token,
  });
}
async function fetchUser(req, res) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findById(decoded._id).select("-password");
    res.status(200).json({ user });
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
}

async function logoutController(req, res) {
  res.clearCookie("token");

  res.status(200).json({
    message: "User logged out successsfully ",
  });
}

module.exports = {
  registerController,
  loginController,
  logoutController,
  fetchUser,
};
