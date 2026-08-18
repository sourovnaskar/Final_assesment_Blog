const express = require("express");

const routes = express.Router();

const authRoutes = require("./authRoutes");
routes.use("/auth", authRoutes);

const categoryRoutes = require("./categoryRoutes");
routes.use("/category", categoryRoutes);

const postRoutes = require("./postRoutes");
routes.use("/post", postRoutes);

module.exports = routes;
