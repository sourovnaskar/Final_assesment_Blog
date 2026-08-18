const express = require("express");
const authController = require("../controller/authController");
const { authCheck, authorize } = require("../middleware/authCheck");
const upload = require("../utils/multerSetup");
const routes = express.Router();

routes.post("/register", authController.register);
routes.post("/verify/email", authController.verifyEmail);
routes.post("/login", authController.login);

routes.get("/profile", authCheck, authController.getProfile);
routes.put(
  "/edit/profile",
  authCheck,
  upload.single("profilePicture"),
  authController.editProfile,
);

module.exports = routes;
