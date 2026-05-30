const router = require("express").Router();

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const {
  createItem,
  getItems,
  getItem,
  updateItem,
  deleteItem,
} = require("../controllers/groceryController");

router.post("/", authMiddleware, createItem);

router.get("/", authMiddleware, getItems);

router.get("/:id", authMiddleware, getItem);

router.put("/:id", authMiddleware, updateItem);

router.delete("/:id", authMiddleware, deleteItem);

module.exports = router;