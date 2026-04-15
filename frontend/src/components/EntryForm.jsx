import { useEffect, useState } from "react";

const expenseCategories = ["Seeds", "Fertilizer", "Labor", "Fuel", "Equipment", "Other"];
const incomeCategories = ["Crop Sale", "Livestock Sale", "Subsidy", "Other"];

const defaultState = {
  type: "expense",
  category: "Seeds",
  amount: "",
  date: new Date().toISOString().slice(0, 10),
  cropName: "",
  quantity: "",
  unit: "kg",
  activity: "",
  timeSpentHours: "",
  notes: ""
};

export default function EntryForm({ onSubmit, editingEntry, onCancelEdit }) {
  const [form, setForm] = useState(defaultState);

  useEffect(() => {
    if (!editingEntry) return;
    setForm({
      type: editingEntry.type,
      category: editingEntry.category,
      amount: editingEntry.amount,
      date: new Date(editingEntry.date).toISOString().slice(0, 10),
      cropName: editingEntry.cropName || "",
      quantity: editingEntry.quantity || "",
      unit: editingEntry.unit || "kg",
      activity: editingEntry.activity || "",
      timeSpentHours: editingEntry.timeSpentHours || "",
      notes: editingEntry.notes || ""
    });
  }, [editingEntry]);

  const categories = form.type === "expense" ? expenseCategories : incomeCategories;

  const handleTypeChange = (type) => {
    setForm((prev) => ({ ...prev, type, category: type === "expense" ? "Seeds" : "Crop Sale" }));
  };

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    await onSubmit({
      ...form,
      amount: Number(form.amount),
      quantity: Number(form.quantity || 0),
      timeSpentHours: Number(form.timeSpentHours || 0)
    });
    setForm(defaultState);
  };

  return (
    <div className="card">
      <h3>{editingEntry ? "Edit Entry" : "Add Entry"}</h3>
      <form className="form-grid" onSubmit={submit}>
        <div className="row">
          <button type="button" onClick={() => handleTypeChange("expense")} className={form.type === "expense" ? "active" : ""}>
            Expense
          </button>
          <button type="button" onClick={() => handleTypeChange("income")} className={form.type === "income" ? "active" : ""}>
            Income
          </button>
        </div>
        <select name="category" value={form.category} onChange={handleChange}>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <input name="amount" type="number" step="0.01" min="0" placeholder="Amount" value={form.amount} onChange={handleChange} required />
        <input name="date" type="date" value={form.date} onChange={handleChange} required />
        {form.type === "income" && (
          <>
            <input name="cropName" placeholder="Crop name (e.g., Wheat)" value={form.cropName} onChange={handleChange} />
            <div className="row">
              <input
                name="quantity"
                type="number"
                step="0.01"
                min="0"
                placeholder="Quantity sold"
                value={form.quantity}
                onChange={handleChange}
              />
              <input name="unit" placeholder="Unit (kg/quintal/ton)" value={form.unit} onChange={handleChange} />
            </div>
          </>
        )}
        <input name="activity" placeholder="Activity (optional)" value={form.activity} onChange={handleChange} />
        <input
          name="timeSpentHours"
          type="number"
          step="0.25"
          min="0"
          placeholder="Time spent in hours (optional)"
          value={form.timeSpentHours}
          onChange={handleChange}
        />
        <textarea name="notes" placeholder="Notes (optional)" value={form.notes} onChange={handleChange} />
        <div className="row">
          <button type="submit">{editingEntry ? "Update" : "Add"}</button>
          {editingEntry && (
            <button type="button" className="secondary" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
