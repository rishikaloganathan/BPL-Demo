const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Login API
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "416" && password === "Admin@123") {
    res.json({
      success: true,
      message: "Login Successful"
    });
  } else {
    res.status(401).json({
      success: false,
      message: "Invalid User ID or Password"
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});