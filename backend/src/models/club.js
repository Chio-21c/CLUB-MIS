// src/models/club.js
import mongoose from "mongoose";

const clubSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  patrons: [{ type: mongoose.Schema.Types.ObjectId, ref: "Patron" }]
});

const Club = mongoose.model("Club", clubSchema);

export default Club;   // 👈 this is the missing default export