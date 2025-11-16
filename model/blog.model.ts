import mongoose, { Schema } from "mongoose";

const blogSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
});

export const Blog = mongoose.models.Blog || mongoose.model("Blog", blogSchema);
