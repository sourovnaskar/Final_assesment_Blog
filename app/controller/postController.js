const Post = require("../models/postModel");
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

class PostController {
  async createPost(req, res) {
    try {
      const { title, content, category, tags } = req.body;
      let image = "";
      if (!title || !content || !category || !tags) {
        return res.status(400).json({
          success: false,
          message: "All fields are required",
        });
      }
      const existingPost = await Post.findOne({ title, content });
      if (existingPost) {
        return res.status(400).json({
          success: false,
          message: "Post allready Exists, You Cannot create same post again ",
        });
      }
      if (req.file) {
        image = `/uploads/${req.file.filename}`;
      }

      const post = await Post.create({
        title,
        content,
        category,
        tags,
        image,
        author: req.user.id,
      });
      return res
        .status(201)
        .json({ success: true, message: "Post created successfully", post });
    } catch (err) {
      return res.status(500).json({ success: false, error: err.message });
    }
  }

  async editPost(req, res) {
    try {
      const updateData = req.body;

      const post = await Post.findOne({
        _id: req.params.id,
        author: req.user.id,
      });
      if (!post) {
        return res.status(404).json({
          success: false,
          message: "Not authorized or post not found",
        });
      }

      if (req.file) {
        updateData.image = `/uploads/${req.file.filename}`;

        if (post.image) {
          const oldImagePath = path.join(process.cwd(), post.image);
          if (fs.existsSync(oldImagePath)) {
            fs.unlinkSync(oldImagePath);
          }
        }
      }

      const updatedPost = await Post.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true },
      );
      return res.status(200).json({
        success: true,
        message: "Post updated successfully",
        post: updatedPost,
      });
    } catch (err) {
      return res.status(500).json({ success: false, error: err.message });
    }
  }

  async deletePost(req, res) {
    try {
      const post = await Post.findOne({
        _id: req.params.id,
        author: req.user.id,
      });
      if (!post) {
        return res.status(404).json({
          success: false,
          message: "Not authorized or post not found",
        });
      }

      if (post.image) {
        const imagePath = path.join(process.cwd(), post.image);
        if (fs.existsSync(imagePath)) {
          fs.unlinkSync(imagePath);
        }
      }

      await Post.findByIdAndDelete(req.params.id);

      return res
        .status(200)
        .json({ success: true, message: "Post deleted successfully" });
    } catch (err) {
      return res.status(500).json({ success: false, error: err.message });
    }
  }
}
module.exports = new PostController();
