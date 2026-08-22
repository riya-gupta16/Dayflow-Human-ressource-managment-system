import { useEffect, useState } from "react";
import { getMyPayroll, getAllPayroll, updatePayroll } from "./payrollApi";

export function MyPayrollView() {
  const [payroll, setPayroll] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyPayroll()
      .then((res) => setPayroll(res.data))
      .catch((err) => setError(err.response?.data?.message || "Failed to load payroll"));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!payroll) return <p>Loading payroll...</p>;

  return (
    <div className="payroll-view">
      <h3>My Salary Structure</h3>
      <p><strong>Base Salary:</strong> ₹{payroll.baseSalary}</p>
      <p><strong>Allowances:</strong> ₹{payroll.allowances}</p>
      <p><strong>Deductions:</strong> ₹{payroll.deductions}</p>
      <p><strong>Net Salary:</strong> ₹{payroll.netSalary}</p>
      <p className="hint">Payroll is read-only. Contact HR for changes.</p>
    </div>
  );
}

export function AdminPayrollView() {
  const [records, setRecords] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ baseSalary: 0, allowances: 0, deductions: 0 });

  const fetchAll = async () => {
    const res = await getAllPayroll();
    setRecords(res.data);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const startEdit = (record) => {
    setEditingId(record.employee._id);
    setForm({
      baseSalary: record.baseSalary,
      allowances: record.allowances,
      deductions: record.deductions,
    });
  };

  const handleSave = async (employeeId) => {
    await updatePayroll(employeeId, form);
    setEditingId(null);
    fetchAll();
  };

  return (
    <div className="admin-payroll-view">
      <h3>All Payroll Records</h3>
      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Base</th>
            <th>Allowances</th>
            <th>Deductions</th>
            <th>Net</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r._id}>
              <td>{r.employee?.name}</td>
              {editingId === r.employee._id ? (
                <>
                  <td>
                    <input
                      type="number"
                      value={form.baseSalary}
                      onChange={(e) => setForm({ ...form, baseSalary: Number(e.target.value) })}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={form.allowances}
                      onChange={(e) => setForm({ ...form, allowances: Number(e.target.value) })}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={form.deductions}
                      onChange={(e) => setForm({ ...form, deductions: Number(e.target.value) })}
                    />
                  </td>
                  <td>-</td>
                  <td>
                    <button onClick={() => handleSave(r.employee._id)}>Save</button>
                    <button onClick={() => setEditingId(null)}>Cancel</button>
                  </td>
                </>
              ) : (
                <>
                  <td>₹{r.baseSalary}</td>
                  <td>₹{r.allowances}</td>
                  <td>₹{r.deductions}</td>
                  <td>₹{r.netSalary}</td>
                  <td>
                    <button onClick={() => startEdit(r)}>Edit</button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
