import { useState } from "react";
import API from "../services/api";

export default function InventoryTable({
  items,
  refreshItems,
}) {
  const [editingId, setEditingId] =
    useState(null);

  const [editForm, setEditForm] =
    useState({
      name: "",
      quantity: "",
      category: "",
      unit: "",
      minStock: "",
    });

  // =========================
  // ALERT LOGIC
  // =========================
  const isLowStock = (item) => {
    return item.quantity <= item.minStock;
  };

  const isExpiringSoon = (item) => {
    if (!item.expiryDate) return false;

    const today = new Date();
    const expiry = new Date(item.expiryDate);

    const diffDays =
      (expiry - today) /
      (1000 * 60 * 60 * 24);

    return diffDays <= 3;
  };

  // =========================
  // DELETE ITEM
  // =========================
  const deleteItem = async (id) => {
    try {
      await API.delete(`/groceries/${id}`);
      refreshItems();
    } catch (error) {
      console.log(error);
    }
  };

  // =========================
  // EDIT START
  // =========================
  const startEdit = (item) => {
    setEditingId(item._id);

    setEditForm({
      name: item.name,
      quantity: item.quantity,
      category: item.category,
      unit: item.unit,
      minStock: item.minStock,
    });
  };

  // =========================
  // SAVE EDIT
  // =========================
  const saveEdit = async (id) => {
    try {
      await API.put(
        `/groceries/${id}`,
        editForm
      );

      setEditingId(null);
      refreshItems();
    } catch (error) {
      console.log(error);
    }
  };

  // =========================
  // INCREASE QTY
  // =========================
  const increaseQty = async (item) => {
    try {
      await API.put(
        `/groceries/${item._id}`,
        {
          quantity:
            Number(item.quantity) + 1,
        }
      );

      refreshItems();
    } catch (error) {
      console.log(error);
    }
  };

  // =========================
  // DECREASE QTY
  // =========================
  const decreaseQty = async (item) => {
    try {
      if (item.quantity <= 0) return;

      await API.put(
        `/groceries/${item._id}`,
        {
          quantity:
            Number(item.quantity) - 1,
        }
      );

      refreshItems();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h2>Inventory List</h2>

      {items.length === 0 ? (
        <p>No items found</p>
      ) : (
        <table
          border="1"
          cellPadding="10"
          style={{
            width: "100%",
            marginTop: "20px",
          }}
        >
          <thead>
            <tr>
              <th>Name</th>
              <th>Quantity</th>
              <th>Unit</th>
              <th>Category</th>
              <th>Min Stock</th>
              <th>Status</th>
              <th>Expiry</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item) => (
              <tr
                key={item._id}
                style={{
                  backgroundColor:
                    isLowStock(item)
                      ? "#ffe5e5"
                      : isExpiringSoon(item)
                      ? "#fff4d6"
                      : "white",
                }}
              >
                {/* NAME */}
                <td>
                  {editingId === item._id ? (
                    <input
                      value={editForm.name}
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          name:
                            e.target.value,
                        })
                      }
                    />
                  ) : (
                    item.name
                  )}
                </td>

                {/* QUANTITY */}
                <td>
                  {editingId === item._id ? (
                    <input
                      type="number"
                      value={
                        editForm.quantity
                      }
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          quantity:
                            e.target.value,
                        })
                      }
                    />
                  ) : (
                    <>
                      {item.quantity}

                      <button
                        onClick={() =>
                          increaseQty(item)
                        }
                      >
                        +
                      </button>

                      <button
                        onClick={() =>
                          decreaseQty(item)
                        }
                      >
                        -
                      </button>
                    </>
                  )}
                </td>

                {/* UNIT */}
                <td>
                  {editingId === item._id ? (
                    <input
                      value={editForm.unit}
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          unit:
                            e.target.value,
                        })
                      }
                    />
                  ) : (
                    item.unit
                  )}
                </td>

                {/* CATEGORY */}
                <td>
                  {editingId === item._id ? (
                    <input
                      value={
                        editForm.category
                      }
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          category:
                            e.target.value,
                        })
                      }
                    />
                  ) : (
                    item.category
                  )}
                </td>

                {/* MIN STOCK */}
                <td>
                  {editingId === item._id ? (
                    <input
                      type="number"
                      value={
                        editForm.minStock
                      }
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          minStock:
                            e.target.value,
                        })
                      }
                    />
                  ) : (
                    item.minStock
                  )}
                </td>

                {/* STATUS */}
                <td>
                  {isLowStock(item) ? (
                    <span
                      style={{
                        color: "red",
                        fontWeight:
                          "bold",
                      }}
                    >
                      LOW STOCK
                    </span>
                  ) : isExpiringSoon(
                      item
                    ) ? (
                    <span
                      style={{
                        color: "orange",
                        fontWeight:
                          "bold",
                      }}
                    >
                      EXPIRING SOON
                    </span>
                  ) : (
                    <span
                      style={{
                        color: "green",
                      }}
                    >
                      OK
                    </span>
                  )}
                </td>

                {/* EXPIRY */}
                <td>
                  {item.expiryDate
                    ? new Date(
                        item.expiryDate
                      ).toLocaleDateString()
                    : "N/A"}
                </td>

                {/* ACTIONS */}
                <td>
                  {editingId ===
                  item._id ? (
                    <button
                      onClick={() =>
                        saveEdit(
                          item._id
                        )
                      }
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() =>
                        startEdit(item)
                      }
                    >
                      Edit
                    </button>
                  )}

                  <button
                    onClick={() =>
                      deleteItem(
                        item._id
                      )
                    }
                    style={{
                      marginLeft:
                        "10px",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}