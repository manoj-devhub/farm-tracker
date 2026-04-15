const money = (n) => `₹${Number(n || 0).toFixed(2)}`;

export default function CropStatsTable({ cropStats }) {
  return (
    <div className="card">
      <h3>Crop Stats</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Crop</th>
              <th>Total Quantity</th>
              <th>Total Income</th>
            </tr>
          </thead>
          <tbody>
            {cropStats.length === 0 ? (
              <tr>
                <td colSpan="3">No crop sale data yet</td>
              </tr>
            ) : (
              cropStats.map((crop) => (
                <tr key={`${crop.cropName}-${crop.unit}`}>
                  <td>{crop.cropName}</td>
                  <td>
                    {Number(crop.totalQuantity || 0).toFixed(2)} {crop.unit || "kg"}
                  </td>
                  <td>{money(crop.totalIncome)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
