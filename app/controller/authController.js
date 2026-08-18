const User = require("../models/userModel");
const otpModel = require("../models/otpModel");

const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

const sendEmail = require("../utils/sendEmail");

class Authcontroller {
  async register(req, res) {
    try {
      const { name, email, password } = req.body;
      if (!name || !email || !password) {
        return res.status(400).json({
          success: false,
          message: "All fields are required",
        });
      }

      const existUser = await User.findOne({ email: email });
      if (existUser) {
        return res.status(400).json({
          success: false,
          message: "Email id already exists",
        });
      }
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const user = new User({
        name,
        email,
        password: hashedPassword,
      });
      await sendEmail(req, user);
      res.status(201).json({
        success: true,
        message: "User Registered Succsessfully and otp send to mail address",
        data: user,
      });
      await user.save();
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async verifyEmail(req, res) {
    try {
      const { email, otp } = req.body;
      if (!email || !otp) {
        return res.status(400).json({
          success: false,
          message: "All fields are required",
        });
      }
      const existingUser = await User.findOne({ email: email });
      if (!existingUser) {
        return res.status(400).json({
          success: false,
          message: "User Doesn't exist",
        });
      }
      if (existingUser.isVerified) {
        return res.status(400).json({
          success: false,
          message: "User Already Verified",
        });
      }
      const emailVerify = await otpModel.findOne({
        userId: existingUser._id,
        otp,
      });
      if (!emailVerify) {
        return res.status(400).json({
          success: false,
          message: "Invalid OTP , please enter valid otp again !",
        });
      }
      const currentTime = new Date();
      const expireTime = new Date(
        emailVerify.createdAt.getTime() + 15 * 60 * 1000,
      );

      if (currentTime > expireTime) {
        await sendEmail(req, existingUser);
        return res.status(400).json({
          success: false,
          message: "OTP has been expired new otp send to your mail id",
        });
      }

      existingUser.isVerified = true;
      await existingUser.save();

      await otpModel.deleteMany({ userId: existingUser._id });

      res.status(200).json({
        success: true,
        message: "OTP verified",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: "All fields are required",
        });
      }
      const existingUser = await User.findOne({ email: email });
      if (!existingUser) {
        return res.status(400).json({
          success: false,
          message: "User Doesn't exist",
        });
      }

      const isMatched = await bcrypt.compare(password, existingUser.password);
      if (!isMatched) {
        return res.status(400).json({
          success: false,
          message: "Invalid Password",
        });
      }
      if (!existingUser.isVerified) {
        return res.status(400).json({
          success: false,
          message: "User not verifed , Verify your account then login again",
        });
      }
      const token = jwt.sign(
        {
          id: existingUser._id,
          name: existingUser.name,
          email: existingUser.email,
          role: existingUser.role,
        },
        process.env.JWT_SECRET_KEY,
        { expiresIn: "30m" },
      );
      res.status(200).json({
        success: true,
        message: "Login Succsessfully",
        token: token,
        data: {
          id: existingUser._id,
          name: existingUser.name,
          email: existingUser.email,
          role: existingUser.role,
        },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getProfile(req, res) {
    try {
      const userProfile = await User.aggregate([
        { $match: { _id: new mongoose.Types.ObjectId(req.user.id) } },
        { $project: { password: 0 ,createdAt:0,updatedAt:0,__v:0} },
      ]);
      return res.status(200).json(userProfile[0]);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }

    async editProfile(req, res) {
    try {
      const { bio, name } = req.body;
      let updateData = { bio, name };
      if (req.file) updateData.profilePicture = `/uploads/${req.file.filename}`;

      const user = await User.findByIdAndUpdate(req.user.id, updateData, {
        new: true,
      }).select("-password");
      return res.status(200).json({ message: "Profile updated", user });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }
}

module.exports = new Authcontroller();
