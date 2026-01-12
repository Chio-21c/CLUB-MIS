// src/models/patron.js
import mongoose from "mongoose";

const patronSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  club: { type: mongoose.Schema.Types.ObjectId, ref: "Club" }
});

const Patron = mongoose.model("Patron", patronSchema);

export default Patron;   // 👈 default export here too