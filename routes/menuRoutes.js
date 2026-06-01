const express = require("express");
const router = express.Router();

const MenuItem = require("../models/Menu");

//post method to add menuItems
router.post("/", async (req, res) => {
  try {
    const data = req.body;

    //create a new menu document using the mongoose model
    const newMenuItem = new MenuItem(data);

    //save the new person to the database
    const response = await newMenuItem.save();
    console.log("data saved");
    res.status(200).json(response);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

//get method for menu Items
router.get("/", async (req, res) => {
  try {
    const data = await MenuItem.find();
    console.log("data fetched");
    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
