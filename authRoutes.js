const express = require("express");
const router = express.Router();
const User = require("../models/User");

/* =====================
   SIGNUP
===================== */
router.post("/signup", async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    // check duplicate email
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    // generate ID safely
    const lastUser = await User.findOne().sort({ createdAt: -1 });

    let newIdNumber = "20260001";

    if (lastUser && lastUser.idNumber) {
      const lastNumber = parseInt(lastUser.idNumber);

      if (!isNaN(lastNumber)) {
        newIdNumber = (lastNumber + 1).toString();
      }
    }

    const newUser = new User({
      name,
      idNumber: newIdNumber,
      email,
      password,
      role
    });

    await newUser.save();

    res.status(201).json({
      message: "User created successfully",
      idNumber: newIdNumber
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error"
    });
  }
});


/* =====================
   LOGIN
===================== */
router.post("/login", async (req, res) => {
  const { identifier, password, role } = req.body;

  try {
    const user = await User.findOne({
      $or: [
        { email: identifier },
        { name: identifier }
      ],
      password,
      role
    });

    if (!user) {
      return res.status(400).json({
        message: "Invalid credentials"
      });
    }

    res.json({ user });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Server error"
    });
  }
});


module.exports = router;