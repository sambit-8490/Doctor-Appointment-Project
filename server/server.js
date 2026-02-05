const express = require("express");
const colors = require("colors");
const morgan = require("morgan");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");

// Load environment variables
dotenv.config();

// Connect MongoDB
connectDB();

// Initialize Express app
const app = express();

/*
==============================
CORS - ALLOW ALL ORIGINS
==============================
⚠ WARNING:
Allowing all origins is NOT recommended for production.
Use only if needed or for development / public API.
*/
app.use(cors({
  origin: "*"
}));

// Middlewares
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/v1/user", require("./routes/userRoutes"));
app.use("/api/v1/appointment", require("./routes/appointmentRoutes"));
app.use("/api", require("./routes/apiRoutes"));

// Port
const port = process.env.PORT || 8000;

// Start server
app.listen(port, () => {
  console.log(
    `Server running in ${process.env.NODE_ENV || "development"} mode on port ${port}`
      .bgCyan.white
  );
});
