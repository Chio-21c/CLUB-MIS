import mongoose from "mongoose";

const membershipSchema = new mongoose.Schema({
  clubId: { type: mongoose.Schema.Types.ObjectId, ref: "Club", required: true },
  admissionNo: { type: String, required: true, unique: true }, // NEW FIELD
  name: { type: String, required: true },        // Student name
  className: { type: String, required: true },   // Student class (e.g. Form 2B)
  gender: { type: String, enum: ["male", "female"], required: true },
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
}, { timestamps: true });

const Membership = mongoose.model("Membership", membershipSchema);

export default Membership;   // 👈 export the Membership model, not Club
