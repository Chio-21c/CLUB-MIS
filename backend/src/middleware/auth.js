// src/middleware/auth.js
import { verifyToken } from "../config/jwt.js";

export const requireAuth = (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: "Missing token" });
  }

  try {
    const decoded = verifyToken(token);
    req.user = decoded; // { id, name } or whatever you include in your token payload
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};