import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, trim: true, lowercase: true, required: true },
  email: { type: String, trim: true, required: true, unique: true },
  date: { type: Date, default: Date.now },
  message: { type: String, required: true, minLength: 10, maxLenght: 1000 },
});

export const collection = mongoose.model("sender", userSchema);
