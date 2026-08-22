import { useEffect, useState } from "react";
import { checkIn, checkOut, getMyAttendance } from "./attendanceApi";

export default function AttendanceView() {
  const [records, setRecords] = useState([]);
  const [range, setRange] = useState("weekly");
  const [message, setMessage] = useState("");

  const fetchRecords = async () => {
    const res = await getMyAttendance(range);
    setRecords(res.data);
  };

  useEffect(() => {
    fetchRecords();
  }, [range]);

  const handleCheckIn = async () => {
    setMessage("");
    try {
      await checkIn();
      fetchRecords();
    } catch (err) {
      setMessage(err.response?.data?.message || "Check-in failed");
    }
  };

  const handleCheckOut = async () => {
    setMessage("");
    try {
      await checkOut();
      fetchRecords();
    } catch (err) {
      setMessage(err.response?.data?.message || "Check-out failed");
    }
  };

  return (
    <div className="attendance-view">
      <h3>Attendance</h3>
      <div className="actions">
        <button onClick={handleCheckIn}>Check In</button>
        <button onClick={handleCheckOut}>Check Out</button>
      </div>
      {message && <p className="error">{message}</p>}

      <div className="range-toggle">
        <button onClick={() => setRange("daily")} disabled={range === "daily"}>Today</button>
        <button onClick={() => setRange("weekly")} disabled={range === "weekly"}>This Week</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Check In</th>
            <th>Check Out</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r._id}>
              <td>{r.date}</td>
              <td>{r.checkIn ? new Date(r.checkIn).toLocaleTimeString() : "-"}</td>
              <td>{r.checkOut ? new Date(r.checkOut).toLocaleTimeString() : "-"}</td>
              <td>{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
