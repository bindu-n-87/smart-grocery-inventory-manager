import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function InventoryChart({ items }) {
  // CATEGORY COUNT DATA
  const categoryData = Object.values(
    items.reduce((acc, item) => {
      acc[item.category] = acc[item.category] || {
        name: item.category,
        value: 0,
      };

      acc[item.category].value += 1;

      return acc;
    }, {})
  );

  // LOW STOCK VS NORMAL
  const stockData = [
    {
      name: "Low Stock",
      value: items.filter(
        (i) => i.quantity <= i.minStock
      ).length,
    },
    {
      name: "Healthy Stock",
      value:
        items.filter(
          (i) => i.quantity > i.minStock
        ).length,
    },
  ];

  const COLORS = ["#ff4d4d", "#4caf50", "#ffa500", "#2196f3"];

  return (
    <div
      style={{
        display: "flex",
        gap: "30px",
        marginTop: "20px",
        flexWrap: "wrap",
      }}
    >
      {/* PIE CHART - STOCK STATUS */}
      <div style={{ width: "400px", height: "300px" }}>
        <h3>Stock Status</h3>

        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={stockData}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
            >
              {stockData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* BAR CHART - CATEGORY */}
      <div style={{ width: "400px", height: "300px" }}>
        <h3>Category Distribution</h3>

        <ResponsiveContainer>
          <BarChart data={categoryData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#4f46e5" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}