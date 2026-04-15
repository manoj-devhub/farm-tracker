const money = (n) => `₹${Number(n || 0).toFixed(2)}`;

export default function SummaryCards({ summary }) {
  const cards = [
    { label: "Total Expense", value: money(summary.totalExpenses), key: "expense" },
    { label: "Total Income", value: money(summary.totalIncome), key: "income" },
    { label: "Profit", value: money(summary.profit), key: summary.profit >= 0 ? "income" : "expense" },
    { label: "Daily Spend", value: money(summary.spending?.daily), key: "neutral" },
    { label: "Weekly Spend", value: money(summary.spending?.weekly), key: "neutral" },
    { label: "Monthly Spend", value: money(summary.spending?.monthly), key: "neutral" },
    { label: "Time Spent", value: `${Number(summary.totalTimeSpentHours || 0).toFixed(2)} hrs`, key: "neutral" }
  ];

  return (
    <div className="summary-grid">
      {cards.map((card) => (
        <div key={card.label} className={`card stat ${card.key}`}>
          <p>{card.label}</p>
          <h3>{card.value}</h3>
        </div>
      ))}
    </div>
  );
}
