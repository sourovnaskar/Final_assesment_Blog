const express = require("express");
const postController = require("../controller/postController");
const { authCheck } = require("../middleware/authCheck");
const upload = require("../utils/multerSetup");

const router = express.Router();

router.post("/create", authCheck, upload.single("image"), postController.createPost);

router.put("/update/:id", authCheck, upload.single("image"), postController.editPost);

router.delete("/delete/:id", authCheck, postController.deletePost);

module.exports = router;
