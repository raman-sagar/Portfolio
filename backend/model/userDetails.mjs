import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: { type: String, trim: true, lowercase: true,},
  email: { type: String, trim: true,unique: true },
  date: { type: Date, default: Date.now },
  message: { type: String, required: true,},
});

export const collection = mongoose.model("sender", userSchema);
