// src/config/jwt.js
import jwt from "jsonwebtoken";

// Sign a token with only the fields you need (id, name, email)
export const signToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1d" });
};

// Verify and decode the token
export const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};