const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userModel = require("../models/user.model");

const router = express.Router();
router.get("/", (req, res) => {
  res.send("hello");
});

router.post("/create", async (req, res) => {
  const { fullname, age, email, password } = req.body;
  try {
    const userexists = await userModel.findOne({ email: email });
    if (userexists) {
      return res.status(503).json({ message: "user already exists" });
    } else {
      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash(password, salt);

      const newUser = await userModel.create({
        fullname,
        age,
        email,
        password: hash,
      });
      const token = jwt.sign({ id: newUser._id }, "anmol");
      console.log(token);
      res.cookie("jwt", token, {
        httpOnly: true,
      });

      return res.status(201).send("user created successfully");
    }
  } catch (err) {
    console.log(err);
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const userexists = await userModel.findOne({ email: email });
    if (userexists) {
      const isMatch = await bcrypt.compare(password, userexists.password);
      if (isMatch) {
        const token = jwt.sign({ id: userexists._id }, "anmol");
        res.cookie("jwt", token);
        res.json({ message: "login successful" });
      } else {
        res.json({ message: "invalid credentials" });
      }
    } else {
      res.json({ message: "user not found" });
    }
  } catch (err) {
    console.log(err);
  }
});

module.exports = router;
