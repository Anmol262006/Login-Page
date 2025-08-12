const express = require("express");
const ownerModel = require("../models/owners.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const router = express.Router();
router.get("/", (req, res) => {
  res.send("hello");
});

console.log(process.env.NODE_ENV);

if (process.env.NODE_ENV === "development") {
  router.post("/create", async (req, res) => {
    try {
      const owners = await ownerModel.find();
      if (owners.length > 0) {
        return res.status(503).send("owner already exists");
      } else {
        const { fullname, age, email, password } = req.body;
        console.log(req.body);

        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);

        const newOwner = await ownerModel.create({
          fullname,
          age,
          email,
          password: hash,
        });
        console.log(newOwner);
        return res.status(201).send(newOwner);
      }
    } catch (err) {
      return res.status(500).send(err);
    }
  });
}

module.exports = router;
