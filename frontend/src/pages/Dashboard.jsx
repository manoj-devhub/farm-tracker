import { useEffect, useMemo, useState } from "react";
import EntryForm from "../components/EntryForm";
import EntriesTable from "../components/EntriesTable";
import SummaryCards from "../components/SummaryCards";
import SpendingChart from "../components/SpendingChart";
import FarmerDetailsCard from "../components/FarmerDetailsCard";
import CropStatsTable from "../components/CropStatsTable";
import { createEntryApi, createFarmApi } from "../api";

export default function Dashboard({ auth, logout }) {
  const api = useMemo(() => createEntryApi(auth.token), [auth.token]);
  const farmApi = useMemo(() => createFarmApi(auth.token), [auth.token]);
  const [entries, setEntries] = useState([]);
  const [summary, setSummary] = useState({ spending: {}, chart: [], cropStats: [] });
  const [profile, setProfile] = useState(auth.user);
  const [editingEntry, setEditingEntry] = useState(null);

  const loadData = async () => {
    const [entriesRes, summaryRes, profileRes] = await Promise.all([api.getEntries(), api.getSummary(), farmApi.getProfile()]);
    setEntries(entriesRes.data);
    setSummary(summaryRes.data);
    setProfile(profileRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmitEntry = async (payload) => {
    if (editingEntry) {
      await api.updateEntry(editingEntry._id, payload);
      setEditingEntry(null);
    } else {
      await api.createEntry(payload);
    }
    await loadData();
  };

  const handleDelete = async (id) => {
    await api.deleteEntry(id);
    await loadData();
  };

  const handleSaveProfile = async (payload) => {
    const res = await farmApi.updateProfile(payload);
    setProfile(res.data);
  };

  return (
    <div className="container">
      <header className="topbar">
        <div>
          <h1>Farm Expense & Profit Tracker</h1>
          <p>Welcome, {profile?.name || auth.user.name}</p>
        </div>
        <button className="secondary" onClick={logout}>Logout</button>
      </header>

      <SummaryCards summary={summary} />

      <div className="layout">
        <EntryForm
          onSubmit={handleSubmitEntry}
          editingEntry={editingEntry}
          onCancelEdit={() => setEditingEntry(null)}
        />
        <SpendingChart data={summary.chart} />
      </div>

      <div className="layout">
        <FarmerDetailsCard profile={profile} onSave={handleSaveProfile} />
        <CropStatsTable cropStats={summary.cropStats || []} />
      </div>

      <EntriesTable entries={entries} onEdit={setEditingEntry} onDelete={handleDelete} />
    </div>
  );
}
