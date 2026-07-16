"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, ImageOff, Loader2, CalendarDays } from "lucide-react";

import api from "@/lib/api";
import ProtectedRoute from "@/components/ProtectedRoute";

const statusStyles = {
  Upcoming: "bg-accent/15 text-accent-text",
  Ongoing: "bg-secondary/15 text-secondary",
  Completed: "bg-muted text-muted-foreground",
};

const emptyForm = {
  attraction: "",
  title: "",
  location: "",
  category: "",
  description: "",
  date: "",
  image: "",
  status: "Upcoming",
};

function ManageEventsContent() {
  const [events, setEvents] = useState([]);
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
      const [eventsRes, attractionsRes] = await Promise.all([
        api.get("/events"),
        api.get("/attractions"),
      ]);
      setEvents(eventsRes.data.events);
      setAttractions(attractionsRes.data.attractions);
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

  const openEdit = (event) => {
    setForm({
      attraction: event.attraction?._id || "",
      title: event.title,
      location: event.location,
      category: event.category,
      description: event.description,
      date: event.date ? event.date.slice(0, 10) : "",
      image: event.image || "",
      status: event.status,
    });
    setEditingId(event._id);
    setError(null);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      if (editingId) {
        await api.put(`/events/${editingId}`, form);
      } else {
        await api.post("/events", form);
      }
      setShowForm(false);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save event.");
    } finally {
      setSaving(false);
    }
  };

  const deleteEvent = async (id) => {
    if (!confirm("Delete this event?")) return;

    try {
      await api.delete(`/events/${id}`);
      setEvents((prev) => prev.filter((e) => e._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete event.");
    }
  };

  return (
    <div className="page-container animate-rise-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="section-eyebrow">
            <CalendarDays size={13} /> Admin
          </span>
          <h1 className="section-title mt-4">Manage Events</h1>
        </div>
        <button onClick={openCreate} className="btn-primary">
          <Plus size={18} className="mr-1.5" /> New Event
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="animate-rise-in mt-8 rounded-3xl border border-border bg-card p-6 shadow-[0_1px_2px_rgba(20,40,31,0.06)]"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-foreground">
              {editingId ? "Edit Event" : "New Event"}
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
            <select
              className="input-field"
              value={form.attraction}
              onChange={(e) => setForm({ ...form, attraction: e.target.value })}
              required
            >
              <option value="">Select attraction</option>
              {attractions.map((a) => (
                <option key={a._id} value={a._id}>
                  {a.name}
                </option>
              ))}
            </select>
            <input
              placeholder="Title"
              className="input-field"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
            <input
              placeholder="Location"
              className="input-field"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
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
              type="date"
              className="input-field"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              required
            />
            <select
              className="input-field"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option>Upcoming</option>
              <option>Ongoing</option>
              <option>Completed</option>
            </select>
            <input
              placeholder="Image URL (optional)"
              className="input-field md:col-span-2"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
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
            {saving ? "Saving…" : editingId ? "Save Changes" : "Create Event"}
          </button>
        </form>
      )}

      <div className="mt-8 overflow-hidden rounded-2xl border border-border">
        <div className="overflow-x-auto">
          <table className="w-full bg-card">
            <thead className="bg-primary text-primary-foreground">
              <tr>
                <th className="p-4 text-left text-sm font-semibold">Event</th>
                <th className="p-4 text-left text-sm font-semibold">Location</th>
                <th className="p-4 text-left text-sm font-semibold">Date</th>
                <th className="p-4 text-left text-sm font-semibold">Status</th>
                <th className="p-4 text-center text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <tr key={i} className="border-t border-border">
                    <td className="p-4" colSpan={5}>
                      <div className="h-6 w-full animate-pulse rounded-lg bg-muted" />
                    </td>
                  </tr>
                ))
              ) : events.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-10 text-center text-muted-foreground">
                    No events yet — create your first one above.
                  </td>
                </tr>
              ) : (
                events.map((event) => (
                  <tr key={event._id} className="border-t border-border transition-colors hover:bg-muted/50">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <span className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-muted text-muted-foreground">
                          {event.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={event.image} alt={event.title} className="size-full object-cover" />
                          ) : (
                            <ImageOff size={16} />
                          )}
                        </span>
                        <span className="font-medium text-foreground">{event.title}</span>
                      </div>
                    </td>
                    <td className="p-4 text-muted-foreground">{event.location}</td>
                    <td className="p-4 text-muted-foreground">
                      {new Date(event.date).toLocaleDateString()}
                    </td>
                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          statusStyles[event.status] || statusStyles.Completed
                        }`}
                      >
                        {event.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => openEdit(event)}
                          aria-label="Edit"
                          className="focus-ring flex size-9 items-center justify-center rounded-lg text-secondary transition-colors hover:bg-muted"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => deleteEvent(event._id)}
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

export default function ManageEventsPage() {
  return (
    <ProtectedRoute requireAdmin>
      <ManageEventsContent />
    </ProtectedRoute>
  );
}
