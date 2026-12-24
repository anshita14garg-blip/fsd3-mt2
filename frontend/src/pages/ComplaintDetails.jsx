import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getComplaint, updateComplaint } from "../services/complaint.service";

function ComplaintDetails() {
  const { id } = useParams();

  const [complaint, setComplaint] = useState(null);

  useEffect(() => {
    getComplaint(id)
      .then(setComplaint)
      .catch((error) => alert(error.message));
  }, [id]);

  const handleUpdate = async (e) => {
    try {
      const updated = await updateComplaint(id, {
        status: e.target.value,
      });

      setComplaint(updated);
      alert("Status updated successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  if (!complaint) return <p>Loading...</p>;

  return (
    <div>
      <h1>Complaint Details</h1>

      <p>
        <b>Name:</b> {complaint.studentName}
      </p>
      <p>
        <b>Roll Number:</b> {complaint.rollNumber}
      </p>
      <p>
        <b>Email:</b> {complaint.email}
      </p>
      <p>
        <b>Category:</b> {complaint.category}
      </p>
      <p>
        <b>Location:</b> {complaint.location}
      </p>
      <p>
        <b>Description:</b> {complaint.description}
      </p>
      <p>
        <b>Status:</b> {complaint.status}
      </p>

      <label>Update Status: </label>

      <select value={complaint.status} onChange={handleUpdate}>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Resolved</option>
      </select>
    </div>
  );
}

export default ComplaintDetails;
