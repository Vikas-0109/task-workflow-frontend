// Reusable toast — import useToast hook to trigger it

import { useState, useCallback } from "react";

export function useToast() {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  return { toast, showToast };
}

export function Toast({ toast }) {
  if (!toast) return null;
  const icon = toast.type === "success" ? "✅" : "❌";
  return (
    <div className={`toast ${toast.type}`}>
      <span>{icon}</span>
      <span>{toast.message}</span>
    </div>
  );
}
