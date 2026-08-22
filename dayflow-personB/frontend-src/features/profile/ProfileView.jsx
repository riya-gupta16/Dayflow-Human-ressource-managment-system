import { useEffect, useState } from "react";
import { getMyProfile, updateMyProfile } from "./profileApi";

export default function ProfileView() {
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ phone: "", address: "", profilePicUrl: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    getMyProfile().then((res) => {
      setProfile(res.data);
      setForm({
        phone: res.data.phone || "",
        address: res.data.address || "",
        profilePicUrl: res.data.profilePicUrl || "",
      });
    });
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async () => {
    const res = await updateMyProfile(form);
    setProfile(res.data);
    setEditing(false);
    setMessage("Profile updated");
    setTimeout(() => setMessage(""), 2000);
  };

  if (!profile) return <p>Loading profile...</p>;

  return (
    <div className="profile-view">
      <h3>My Profile</h3>
      <p><strong>Name:</strong> {profile.name}</p>
      <p><strong>Employee ID:</strong> {profile.employeeId}</p>
      <p><strong>Email:</strong> {profile.email}</p>
      <p><strong>Job Title:</strong> {profile.jobTitle || "-"}</p>

      {editing ? (
        <>
          <label>
            Phone
            <input name="phone" value={form.phone} onChange={handleChange} />
          </label>
          <label>
            Address
            <input name="address" value={form.address} onChange={handleChange} />
          </label>
          <label>
            Profile Picture URL
            <input name="profilePicUrl" value={form.profilePicUrl} onChange={handleChange} />
          </label>
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <p><strong>Phone:</strong> {profile.phone || "-"}</p>
          <p><strong>Address:</strong> {profile.address || "-"}</p>
          <button onClick={() => setEditing(true)}>Edit Profile</button>
        </>
      )}

      {message && <p className="success">{message}</p>}
    </div>
  );
}
