import { useEffect, useState } from "react";
import { getMyLeaves, getAllLeaves, updateLeaveStatus } from "./leaveApi";

export default function LeaveList({ isAdmin = false }) {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLeaves = async () => {
    setLoading(true);
    const res = isAdmin ? await getAllLeaves() : await getMyLeaves();
    setLeaves(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchLeaves();
  }, [isAdmin]);

  const handleDecision = async (id, status) => {
    const comment = window.prompt(`Add a comment (optional) for ${status}:`) || "";
    await updateLeaveStatus(id, { status, comment });
    fetchLeaves();
  };

  if (loading) return <p>Loading leave requests...</p>;
  if (leaves.length === 0) return <p>No leave requests found.</p>;

  return (
    <div className="leave-list">
      <h3>{isAdmin ? "All Leave Requests" : "My Leave Requests"}</h3>
      <table>
        <thead>
          <tr>
            {isAdmin && <th>Employee</th>}
            <th>Type</th>
            <th>Dates</th>
            <th>Remarks</th>
            <th>Status</th>
            {isAdmin && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {leaves.map((leave) => (
            <tr key={leave._id}>
              {isAdmin && <td>{leave.employee?.name}</td>}
              <td>{leave.leaveType}</td>
              <td>{leave.startDate?.slice(0, 10)} → {leave.endDate?.slice(0, 10)}</td>
              <td>{leave.remarks || "-"}</td>
              <td>
                <span className={`status status-${leave.status}`}>{leave.status}</span>
              </td>
              {isAdmin && leave.status === "pending" && (
                <td>
                  <button onClick={() => handleDecision(leave._id, "approved")}>Approve</button>
                  <button onClick={() => handleDecision(leave._id, "rejected")}>Reject</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
