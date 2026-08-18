const express = require("express");
const { authCheck, authorize } = require("../middleware/authCheck");
const categoryController = require("../controller/categoryController");
const routes = express.Router();

routes.post(
  "/create",
  authCheck,
  authorize("Admin"),
  categoryController.createCategory,
);
routes.get(
  "/get",
  authCheck,
  authorize("Admin"),
  categoryController.getCategoriesWithPosts,
);
module.exports = routes;
