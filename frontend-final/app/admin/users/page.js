"use client";

import { useEffect, useState } from "react";
import { ShieldCheck, Users as UsersIcon } from "lucide-react";

import api from "@/lib/api";
import ProtectedRoute from "@/components/ProtectedRoute";

function ManageUsersContent() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await api.get("/auth/users");
        setUsers(response.data.users);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <div className="page-container animate-rise-in">
      <span className="section-eyebrow">
        <UsersIcon size={13} /> Admin
      </span>
      <h1 className="section-title mt-4">Users</h1>
      <p className="section-subtitle">
        {loading ? (
          "Loading…"
        ) : (
          <>
            <span className="font-semibold text-foreground">{users.length}</span> registered user
            {users.length === 1 ? "" : "s"}.
          </>
        )}
      </p>

      <div className="mt-8 overflow-hidden rounded-2xl border border-border">
        <div className="overflow-x-auto">
          <table className="w-full bg-card">
            <thead className="bg-primary text-primary-foreground">
              <tr>
                <th className="p-4 text-left text-sm font-semibold">Name</th>
                <th className="p-4 text-left text-sm font-semibold">Email</th>
                <th className="p-4 text-left text-sm font-semibold">Preferred City</th>
                <th className="p-4 text-left text-sm font-semibold">Role</th>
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
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-10 text-center text-muted-foreground">
                    No users yet.
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user._id} className="border-t border-border transition-colors hover:bg-muted/50">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-primary">
                          {user.name?.trim()?.[0]?.toUpperCase() || "U"}
                        </span>
                        <span className="font-medium text-foreground">{user.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-muted-foreground">{user.email}</td>
                    <td className="p-4 text-muted-foreground">{user.preferred_city || "—"}</td>
                    <td className="p-4">
                      {user.role === "admin" ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent-text">
                          <ShieldCheck size={12} /> Admin
                        </span>
                      ) : (
                        <span className="text-sm text-muted-foreground">User</span>
                      )}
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

export default function ManageUsersPage() {
  return (
    <ProtectedRoute requireAdmin>
      <ManageUsersContent />
    </ProtectedRoute>
  );
}
