import { useState } from "react";
import { applyLeave } from "./leaveApi";

export default function LeaveForm({ onApplied }) {
  const [form, setForm] = useState({
    leaveType: "paid",
    startDate: "",
    endDate: "",
    remarks: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await applyLeave(form);
      onApplied?.(res.data);
      setForm({ leaveType: "paid", startDate: "", endDate: "", remarks: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit leave request");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="leave-form">
      <h3>Apply for Leave</h3>

      <label>
        Leave Type
        <select name="leaveType" value={form.leaveType} onChange={handleChange}>
          <option value="paid">Paid</option>
          <option value="sick">Sick</option>
          <option value="unpaid">Unpaid</option>
        </select>
      </label>

      <label>
        Start Date
        <input type="date" name="startDate" value={form.startDate} onChange={handleChange} required />
      </label>

      <label>
        End Date
        <input type="date" name="endDate" value={form.endDate} onChange={handleChange} required />
      </label>

      <label>
        Remarks
        <textarea name="remarks" value={form.remarks} onChange={handleChange} placeholder="Optional" />
      </label>

      {error && <p className="error">{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Submit Request"}
      </button>
    </form>
  );
}
