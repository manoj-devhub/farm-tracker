import { useEffect, useState } from "react";

const defaultForm = {
  name: "",
  phone: "",
  farmName: "",
  village: "",
  district: "",
  state: "",
  landSizeAcres: ""
};

export default function FarmerDetailsCard({ profile, onSave }) {
  const [form, setForm] = useState(defaultForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!profile) return;
    setForm({
      name: profile.name || "",
      phone: profile.phone || "",
      farmName: profile.farmName || "",
      village: profile.village || "",
      district: profile.district || "",
      state: profile.state || "",
      landSizeAcres: String(profile.landSizeAcres || "")
    });
  }, [profile]);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSaving(true);
    try {
      await onSave({ ...form, landSizeAcres: Number(form.landSizeAcres || 0) });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save farmer details");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card">
      <h3>Farmer Details</h3>
      <form className="form-grid" onSubmit={submit}>
        <input name="name" placeholder="Farmer name" value={form.name} onChange={handleChange} required />
        <input name="phone" placeholder="Phone number" value={form.phone} onChange={handleChange} />
        <input name="farmName" placeholder="Farm name" value={form.farmName} onChange={handleChange} />
        <input name="village" placeholder="Village" value={form.village} onChange={handleChange} />
        <input name="district" placeholder="District" value={form.district} onChange={handleChange} />
        <input name="state" placeholder="State" value={form.state} onChange={handleChange} />
        <input
          name="landSizeAcres"
          type="number"
          min="0"
          step="0.01"
          placeholder="Land size (acres)"
          value={form.landSizeAcres}
          onChange={handleChange}
        />
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save Farmer Details"}
        </button>
      </form>
    </div>
  );
}
