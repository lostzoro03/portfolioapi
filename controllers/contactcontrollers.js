const express = require("express");
const router = express.Router();
const Contact = require("../modules/contact");

router.post("/contact/create", async (req, res) => {
  try {
    const conatct = new conatct(req.body);
    await conatct.save();
    res.status(201).json(conatct);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get("/conatct/find", async (req, res) => {
  try {
    const conatct = await conatct.find();
    res.json(conatct);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
