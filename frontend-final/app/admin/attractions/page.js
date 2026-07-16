"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, ImageOff, Loader2, MapPinned } from "lucide-react";

import api from "@/lib/api";
import ProtectedRoute from "@/components/ProtectedRoute";

const emptyForm = {
  name: "",
  city: "",
  state: "",
  category: "",
  description: "",
  image: "",
  rating: "",
};

function ManageAttractionsContent() {
  const [attractions, setAttractions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const response = await api.get("/attractions");
      setAttractions(response.data.attractions);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openCreate = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError(null);
    setShowForm(true);
  };

  const openEdit = (attraction) => {
    setForm({
      name: attraction.name,
      city: attraction.city,
      state: attraction.state,
      category: attraction.category,
      description: attraction.description,
      image: attraction.image || "",
      rating: attraction.rating || "",
    });
    setEditingId(attraction._id);
    setError(null);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = { ...form, rating: form.rating ? Number(form.rating) : 0 };

    try {
      if (editingId) {
        await api.put(`/attractions/${editingId}`, payload);
      } else {
        await api.post("/attractions", payload);
      }
      setShowForm(false);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save attraction.");
    } finally {
      setSaving(false);
    }
  };

  const deleteAttraction = async (id) => {
    if (!confirm("Delete this attraction?")) return;

    try {
      await api.delete(`/attractions/${id}`);
      setAttractions((prev) => prev.filter((a) => a._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete attraction.");
    }
  };

  return (
    <div className="page-container animate-rise-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="section-eyebrow">
            <MapPinned size={13} /> Admin
          </span>
          <h1 className="section-title mt-4">Manage Attractions</h1>
        </div>
        <button onClick={openCreate} className="btn-primary">
          <Plus size={18} className="mr-1.5" /> New Attraction
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="animate-rise-in mt-8 rounded-3xl border border-border bg-card p-6 shadow-[0_1px_2px_rgba(20,40,31,0.06)]"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-foreground">
              {editingId ? "Edit Attraction" : "New Attraction"}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              aria-label="Close"
              className="focus-ring flex size-8 items-center justify-center rounded-full transition-colors hover:bg-muted"
            >
              <X size={18} className="text-muted-foreground" />
            </button>
          </div>

          {error && <p className="mt-3 text-sm text-destructive">{error}</p>}

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <input
              placeholder="Name"
              className="input-field"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <input
              placeholder="City"
              className="input-field"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              required
            />
            <input
              placeholder="State"
              className="input-field"
              value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })}
              required
            />
            <input
              placeholder="Category"
              className="input-field"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              required
            />
            <input
              placeholder="Image URL (optional)"
              className="input-field"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
            />
            <input
              type="number"
              step="0.1"
              min="0"
              max="5"
              placeholder="Rating (0-5, optional)"
              className="input-field"
              value={form.rating}
              onChange={(e) => setForm({ ...form, rating: e.target.value })}
            />
          </div>

          <textarea
            placeholder="Description"
            className="input-field mt-4 min-h-24 resize-none"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />

          <button type="submit" disabled={saving} className="btn-primary mt-5">
            {saving && <Loader2 size={16} className="mr-2 animate-spin" />}
            {saving ? "Saving…" : editingId ? "Save Changes" : "Create Attraction"}
          </button>
        </form>
      )}

      <div className="mt-8 overflow-hidden rounded-2xl border border-border">
        <div className="overflow-x-auto">
          <table className="w-full bg-card">
            <thead className="bg-primary text-primary-foreground">
              <tr>
                <th className="p-4 text-left text-sm font-semibold">Attraction</th>
                <th className="p-4 text-left text-sm font-semibold">City</th>
                <th className="p-4 text-left text-sm font-semibold">Category</th>
                <th className="p-4 text-center text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <tr key={i} className="border-t border-border">
                    <td className="p-4" colSpan={4}>
                      <div className="h-6 w-full animate-pulse rounded-lg bg-muted" />
                    </td>
                  </tr>
                ))
              ) : attractions.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-10 text-center text-muted-foreground">
                    No attractions yet — create your first one above.
                  </td>
                </tr>
              ) : (
                attractions.map((item) => (
                  <tr key={item._id} className="border-t border-border transition-colors hover:bg-muted/50">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <span className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-muted text-muted-foreground">
                          {item.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={item.image} alt={item.name} className="size-full object-cover" />
                          ) : (
                            <ImageOff size={16} />
                          )}
                        </span>
                        <span className="font-medium text-foreground">{item.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-muted-foreground">{item.city}</td>
                    <td className="p-4 text-muted-foreground">{item.category}</td>
                    <td className="p-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => openEdit(item)}
                          aria-label="Edit"
                          className="focus-ring flex size-9 items-center justify-center rounded-lg text-secondary transition-colors hover:bg-muted"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => deleteAttraction(item._id)}
                          aria-label="Delete"
                          className="focus-ring flex size-9 items-center justify-center rounded-lg text-destructive transition-colors hover:bg-destructive/10"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function ManageAttractionsPage() {
  return (
    <ProtectedRoute requireAdmin>
      <ManageAttractionsContent />
    </ProtectedRoute>
  );
}
