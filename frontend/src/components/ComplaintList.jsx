import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

function ComplaintList({ complaints, onDelete }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Roll Number</th>
          <th>Category</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {complaints.map((c) => (
          <tr key={c._id}>
            <td>{c.studentName}</td>
            <td>{c.rollNumber}</td>
            <td>{c.category}</td>
            <td>
              <StatusBadge status={c.status} />
            </td>

            <td>
              <Link to={`/complaints/${c._id}`}>View</Link>

              {" | "}

              <button onClick={() => onDelete(c._id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ComplaintList;
