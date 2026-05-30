import { useState } from "react";
import API from "../services/api";

export default function AddItemForm({ refreshItems }) {
  const [formData, setFormData] = useState({
    name: "",
    quantity: "",
    unit: "",
    category: "",
    minStock: "",
    expiryDate: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/groceries", formData);

      setFormData({
        name: "",
        quantity: "",
        unit: "",
        category: "",
        minStock: "",
        expiryDate: "",
      });

      refreshItems();
    } catch (error) {
      console.log(error);
      alert("Failed to add item");
    }
  };

  return (
    <div>
      <h2>Add Grocery Item</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Item Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          name="quantity"
          type="number"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
        />

        <input
          name="unit"
          placeholder="Unit"
          value={formData.unit}
          onChange={handleChange}
        />

        <input
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
        />

        <input
          name="minStock"
          type="number"
          placeholder="Min Stock"
          value={formData.minStock}
          onChange={handleChange}
        />

        <input
          name="expiryDate"
          type="date"
          value={formData.expiryDate}
          onChange={handleChange}
        />

        <button type="submit">
          Add Item
        </button>
      </form>
    </div>
  );
}