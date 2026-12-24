const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const getDashboard = async () => {
  const res = await fetch(`${API}/api/dashboard`);

  if (!res.ok) {
    throw new Error("Failed to load dashboard");
  }

  return res.json();
};
