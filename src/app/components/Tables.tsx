import React from "react";
import { TablesProps } from "../types/table";


export default function Tables({
  users,
  loading,
  hasMore,
  onDelete,
  containerRef,
}: TablesProps) {
  return (
    <div
      ref={containerRef}
      style={{
        maxHeight: "400px",
        overflowY: "auto",
        border: "1px solid #ddd",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        background: "#fff",
      }}
    >
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#f5f5f5" }}>
            <th style={{ padding: "0.75rem", border: "1px solid #ddd", textAlign: "left" }}>Email</th>
            <th style={{ padding: "0.75rem", border: "1px solid #ddd", textAlign: "left" }}>First Name</th>
            <th style={{ padding: "0.75rem", border: "1px solid #ddd", textAlign: "left" }}>Last Name</th>
            <th style={{ padding: "0.75rem", border: "1px solid #ddd", textAlign: "left" }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={4} style={{ textAlign: "center", padding: "1rem" }}>Loading...</td>
            </tr>
          ) : users.length === 0 && !loading ? (
            <tr>
              <td colSpan={4} style={{ textAlign: "center", padding: "1rem" }}>No users found.</td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td style={{ padding: "0.75rem", border: "1px solid #ddd" }}>{user.email}</td>
                <td style={{ padding: "0.75rem", border: "1px solid #ddd" }}>{user.first_name}</td>
                <td style={{ padding: "0.75rem", border: "1px solid #ddd" }}>{user.last_name}</td>
                <td style={{ padding: "0.75rem", border: "1px solid #ddd" }}>
                  <button
                    onClick={() => onDelete(user.id)}
                    style={{
                      padding: "0.4rem 0.8rem",
                      borderRadius: "4px",
                      border: "none",
                      background: "#e00",
                      color: "#fff",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      {!hasMore && (
        <div style={{ textAlign: "center", marginTop: "1rem", color: "#888" }}>
          No more users to load.
        </div>
      )}
    </div>
  );
}
