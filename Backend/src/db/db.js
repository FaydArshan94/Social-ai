const mongoose = require("mongoose");

function connectDB() {
  mongoose.connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("Db connect successfully");
  })
  .catch((error)=>{
    console.error("Mongodb connection failed:", error)
  })
}


module.exports = connectDB