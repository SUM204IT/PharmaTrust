const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();

const { dbConnect } = require("./config/database");
const manufacturerRoutes = require("./routes/manufacturerRoutes");

const PORT = process.env.PORT || 4000;

// database connection
dbConnect();

// middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// routes
app.use("/api/v1", manufacturerRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Server is running");
});

// server start
app.listen(PORT, () => {
  console.log(`App is running on port ${PORT}`);
});