const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const getComplaints = async () => {
  const res = await fetch(`${API}/api/complaints`);
  if (!res.ok) throw new Error("Failed to fetch complaints");
  return res.json();
};

export const getComplaint = async (id) => {
  const res = await fetch(`${API}/api/complaints/${id}`);
  if (!res.ok) throw new Error("Complaint not found");
  return res.json();
};

export const addComplaint = async (data) => {
  const res = await fetch(`${API}/api/complaints`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await res.json();
  if (!res.ok) throw new Error(result.message || "Submission failed");
  return result;
};

export const updateComplaint = async (id, data) => {
  const res = await fetch(`${API}/api/complaints/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await res.json();
  if (!res.ok) throw new Error(result.message || "Update failed");
  return result;
};

export const deleteComplaint = async (id) => {
  const res = await fetch(`${API}/api/complaints/${id}`, {
    method: "DELETE",
  });

  const result = await res.json();
  if (!res.ok) throw new Error(result.message || "Delete failed");
  return result;
};
