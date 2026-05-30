import { useEffect, useState } from "react";
import API from "../services/api";

import AddItemForm from "../components/AddItemForm";
import InventoryTable from "../components/InventoryTable";
import InventoryChart from "../components/InventoryChart";

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // =========================
  // FETCH ITEMS
  // =========================
  const fetchItems = async () => {
    try {
      const res = await API.get("/groceries");
      setItems(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // =========================
  // LOGOUT
  // =========================
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  // =========================
  // FILTER LOGIC
  // =========================
  const filteredItems = items.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      item.category === category;

    return matchesSearch && matchesCategory;
  });

  const categories = [
    "All",
    ...new Set(items.map((i) => i.category)),
  ];

  // =========================
  // ALERTS
  // =========================
  const lowStockCount = items.filter(
    (i) => i.quantity <= i.minStock
  ).length;

  const expiringCount = items.filter((item) => {
    if (!item.expiryDate) return false;

    const diffDays =
      (new Date(item.expiryDate) -
        new Date()) /
      (1000 * 60 * 60 * 24);

    return diffDays <= 3;
  }).length;

  // =========================
  // UI
  // =========================
  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.title}>
          Smart Grocery Inventory Manager
        </h1>

        <button
          onClick={logout}
          style={styles.logoutBtn}
        >
          Logout
        </button>
      </div>

      {/* STATS */}
      <div style={styles.statsRow}>
        <div style={styles.cardRed}>
          🔴 Low Stock: {lowStockCount}
        </div>

        <div style={styles.cardOrange}>
          🟡 Expiring: {expiringCount}
        </div>

        <div style={styles.cardGreen}>
          📦 Total Items: {items.length}
        </div>
      </div>

      {/* SEARCH + FILTER */}
      <div style={styles.filterRow}>
        <input
          style={styles.input}
          type="text"
          placeholder="Search item..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          style={styles.select}
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          {categories.map((cat, i) => (
            <option key={i} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* CHARTS */}
      <div style={styles.section}>
        <InventoryChart items={items} />
      </div>

      {/* ADD ITEM */}
      <div style={styles.section}>
        <AddItemForm
          refreshItems={fetchItems}
        />
      </div>

      {/* INVENTORY TABLE */}
      <div style={styles.section}>
        <InventoryTable
          items={filteredItems}
          refreshItems={fetchItems}
        />
      </div>
    </div>
  );
}

// =========================
// FIXED PROFESSIONAL STYLES
// =========================
const styles = {
  page: {
    padding: "25px",
    minHeight: "100vh",
    background: "#f4f6fb", // light SaaS background
    fontFamily: "Arial, sans-serif",
    color: "#1f2937", // DARK TEXT FIX (important)
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
  },

  title: {
    margin: 0,
    color: "#111827", // FIX: visible dark heading
    fontSize: "26px",
  },

  logoutBtn: {
    padding: "8px 14px",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  statsRow: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
    marginTop: "15px",
  },

  cardRed: {
    padding: "12px",
    background: "#fee2e2",
    borderRadius: "10px",
    minWidth: "150px",
    fontWeight: "bold",
  },

  cardOrange: {
    padding: "12px",
    background: "#ffedd5",
    borderRadius: "10px",
    minWidth: "150px",
    fontWeight: "bold",
  },

  cardGreen: {
    padding: "12px",
    background: "#dcfce7",
    borderRadius: "10px",
    minWidth: "150px",
    fontWeight: "bold",
  },

  filterRow: {
    display: "flex",
    gap: "10px",
    marginTop: "20px",
    flexWrap: "wrap",
  },

  input: {
    padding: "10px",
    flex: 1,
    minWidth: "200px",
    border: "1px solid #ccc",
    borderRadius: "6px",
  },

  select: {
    padding: "10px",
    minWidth: "160px",
    border: "1px solid #ccc",
    borderRadius: "6px",
  },

  section: {
    marginTop: "25px",
    background: "#ffffff",
    padding: "18px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
  },
};