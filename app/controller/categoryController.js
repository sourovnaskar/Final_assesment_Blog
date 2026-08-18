const { truncate } = require("node:fs");
const Category = require("../models/categoryModel");
class CategoryController {
  async createCategory(req, res) {
    try {
      const { name, description } = req.body;
      if (!name || !description) {
        return res.status(400).json({
          success: false,
          message: "All fields are required",
        });
      }
      const existingCategory = await Category.findOne({ name });
      if (existingCategory) {
        return res.status(400).json({
          success: false,
          message: "Category allready Exists",
        });
      }
      const category = new Category({
        name,
        description,
      });
      await category.save();
      return res.status(201).json({
        success: true,
        message: "Category added successfully",
        category,
      });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

  async getCategoriesWithPosts(req, res) {
    try {
      const data = await Category.aggregate([
        {
          $lookup: {
            from: "posts",
            localField: "_id",
            foreignField: "category",
            as: "posts",
          },
        },
        {
          $addFields: { totalPosts: { $size: "$posts" } },
        },
        {
          $project: { name: 1, description: 1, totalPosts: 1, posts: 1 },
        },
      ]);
      return res
        .status(200)
        .json({ success: true, message: "Data Has been Fetched ", data });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }
}
module.exports = new CategoryController();
