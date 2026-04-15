const formatCurrency = (value) => `₹${Number(value || 0).toFixed(2)}`;

export default function EntriesTable({ entries, onEdit, onDelete }) {
  return (
    <div className="card">
      <h3>Entries</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Category</th>
              <th>Crop</th>
              <th>Quantity</th>
              <th>Amount</th>
              <th>Activity</th>
              <th>Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {entries.length === 0 ? (
              <tr>
                <td colSpan="9">No entries yet</td>
              </tr>
            ) : (
              entries.map((entry) => (
                <tr key={entry._id}>
                  <td>{new Date(entry.date).toLocaleDateString()}</td>
                  <td className={entry.type}>{entry.type}</td>
                  <td>{entry.category}</td>
                  <td>{entry.cropName || "-"}</td>
                  <td>{entry.quantity ? `${Number(entry.quantity).toFixed(2)} ${entry.unit || "kg"}` : "-"}</td>
                  <td>{formatCurrency(entry.amount)}</td>
                  <td>{entry.activity || "-"}</td>
                  <td>{entry.timeSpentHours || 0}h</td>
                  <td>
                    <button onClick={() => onEdit(entry)} className="small-btn">Edit</button>
                    <button onClick={() => onDelete(entry._id)} className="small-btn danger">Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
