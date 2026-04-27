require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/authRoutes");

const app = express();

/* =====================
   MIDDLEWARE
===================== */
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

/* =====================
   ROUTES
===================== */
app.use("/", authRoutes);

/* =====================
   DB
===================== */
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("DB Error:", err));

/* =====================
   TEST ROUTE
===================== */
app.get("/", (req, res) => {
  res.send("Server is working 🚀");
});

/* =====================
   START
===================== */
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});