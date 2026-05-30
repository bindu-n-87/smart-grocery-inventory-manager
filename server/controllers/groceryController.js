const GroceryItem = require("../models/GroceryItem");


// CREATE ITEM
exports.createItem = async (req, res) => {
  try {
    const item = await GroceryItem.create({
      ...req.body,
      user: req.user.id,
    });

    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET ALL ITEMS
exports.getItems = async (req, res) => {
  try {
    const items = await GroceryItem.find({
      user: req.user.id,
    });

    res.json(items);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET SINGLE ITEM
exports.getItem = async (req, res) => {
  try {
    const item = await GroceryItem.findById(
      req.params.id
    );

    res.json(item);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// UPDATE ITEM
exports.updateItem = async (req, res) => {
  try {
    const item =
      await GroceryItem.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(item);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// DELETE ITEM
exports.deleteItem = async (req, res) => {
  try {
    await GroceryItem.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Item deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};