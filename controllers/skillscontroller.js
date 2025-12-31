const express = require("express");
const router = express.router();
const skills = require("../modules/skills");
const skills = require("../modules/skills");

router.post("/skills/creat", async (req, res) => {
  try {
    const skills = new skills(req.body);
    await skills.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get("/skills", async (req, res) => {
  try {
    const skills = await skills.find();
    res.json(skills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
module.exports = router;
