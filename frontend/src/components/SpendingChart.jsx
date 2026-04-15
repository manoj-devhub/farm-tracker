import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const COLORS = ["#ef4444", "#f97316", "#eab308", "#3b82f6", "#22c55e", "#a855f7", "#14b8a6"];

export default function SpendingChart({ data }) {
  return (
    <div className="card">
      <h3>Expense Category Breakdown</h3>
      {data?.length ? (
        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie data={data} dataKey="amount" nameKey="_id" outerRadius={100} label>
                {data.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <p>No expense data to chart yet.</p>
      )}
    </div>
  );
}
