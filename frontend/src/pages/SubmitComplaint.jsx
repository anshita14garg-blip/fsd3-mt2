import ComplaintForm from "../components/ComplaintForm";
import { addComplaint } from "../services/complaint.service";

function SubmitComplaint() {
  const handleSubmit = async (data) => {
    await addComplaint(data);
    alert("Complaint submitted successfully!");
  };

  return (
    <div>
      <h1>Submit Complaint</h1>

      <ComplaintForm onSubmit={handleSubmit} />
    </div>
  );
}

export default SubmitComplaint;
