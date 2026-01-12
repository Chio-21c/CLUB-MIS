// src/app.js
import express from "express";
import cors from "cors";
import helmet from "helmet";

import authRoutes from "./routes/authroutes.js";
import clubRoutes from "./routes/clubroutes.js";
import membershipRoutes from "./routes/membershiproutes.js";
import reportRoutes from "./routes/reportroutes.js";
import dashboardRoutes from "./routes/dashboardroutes.js";
import userRoutes from "./routes/userroutes.js";
import patronRoutes from "./routes/patronroutes.js";

import { errorHandler } from "./middleware/errorhandler.js";

const app = express();

// Middleware
app.use(helmet());
app.use(express.json());

// ✅ Single CORS configuration for frontend
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/clubs", clubRoutes);
app.use("/api/memberships", membershipRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/users", userRoutes);
app.use("/api/patrons", patronRoutes);

// Error handler
app.use(errorHandler);

app.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});

export default app;