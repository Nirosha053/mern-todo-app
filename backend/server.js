require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();

// Middleware
app.use(cors());          // allow the React app to call this API
app.use(express.json());  // read JSON from request bodies

// Routes
app.get("/", (req, res) => res.send("To-Do API is running"));
app.use("/api/tasks", taskRoutes);

// Error handling (must come after the routes)
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
