// Client Component: Handles CSR, scroll, delete, undo, toast
"use client";
import { useEffect, useState, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { User } from "../types/user";
import { fetchUsers } from "../services";
import Tables from "./Tables";

type ClientTableProps = {
  initialUsers: User[];
  initialTotalPages: number;
  perPage: number;
};

export function ClientTable({ initialUsers, initialTotalPages, perPage }: ClientTableProps) {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(page < initialTotalPages);
  const containerRef = useRef<HTMLDivElement>(null);
  const [pendingDelete, setPendingDelete] = useState<{ user: User; timer: NodeJS.Timeout } | null>(null);

  // CSR: Fetch more users on scroll
  useEffect(() => {
    if (page === 1) return; // SSR already loaded
    setLoading(true);
    fetchUsers(page, perPage)
      .then((data) => {
        setUsers((prev) => [...prev, ...data.data]);
        setHasMore(page < data.total_pages);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [page, perPage]);

  // Infinite scroll handler
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || loading || !hasMore) return;
      const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
      if (scrollTop + clientHeight >= scrollHeight - 50) {
        setPage((prev) => (hasMore ? prev + 1 : prev));
      }
    };
    const container = containerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll);
    }
    return () => {
      if (container) {
        container.removeEventListener("scroll", handleScroll);
      }
    };
  }, [loading, hasMore]);

  // Delete handler with toast and undo
  const handleDelete = (id: number) => {
    const userToDelete = users.find((u) => u.id === id);
    if (!userToDelete) return;

    setUsers((prev) => prev.filter((user) => user.id !== id));

    let timer: NodeJS.Timeout;

    const undoDelete = () => {
      clearTimeout(timer);
      setUsers((prev) => [userToDelete, ...prev]);
      setPendingDelete(null);
      toast.dismiss();
    };

    const toastId = toast(
      <div>
        User deleted successfully!
        <button
          style={{
            marginLeft: "1rem",
            background: "#0070f3",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            padding: "0.3rem 0.8rem",
            cursor: "pointer",
          }}
          onClick={undoDelete}
        >
          Undo
        </button>
      </div>,
      {
        autoClose: 3000,
        closeOnClick: false,
        pauseOnHover: true,
      }
    );

    timer = setTimeout(() => {
      setPendingDelete(null);
      toast.dismiss(toastId);
    }, 3000);

    setPendingDelete({ user: userToDelete, timer });
  };

  return (
    <div style={{ padding: "2rem" }}>
      <ToastContainer />
      <h2 style={{ marginBottom: "1rem", fontWeight: "bold" }}>User List</h2>
      <Tables
        users={users}
        loading={loading}
        hasMore={hasMore}
        onDelete={handleDelete}
        containerRef={containerRef}
      />
    </div>
  );
}