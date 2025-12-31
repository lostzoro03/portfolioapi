const express = require("express");
const router = express.router();
const project = require("../modules/project");
const { route } = require("./usercontroller");
const project = require("../modules/project");
const project = require("../modules/project");

router.post("/project/creat", async (req, res) => {
  try {
    const project = new project(req, body);
    await project.save();
    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get("project/find", async (req, res) => {
  try {
    const project = await project.find();
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
module.exports = router;
