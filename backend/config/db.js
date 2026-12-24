const mongoose = require("mongoose");
const dns = require("dns");

// Use public DNS servers to avoid Windows/local DNS SRV lookup refusals (querySrv ECONNREFUSED)
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.log("Database Error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
