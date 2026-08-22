import { useState } from "react";

import LoginForm from "./features/auth/LoginForm";
import SignupForm from "./features/auth/SignupForm";
import ProfileView from "./features/profile/ProfileView";
import AttendanceView from "./features/attendance/AttendanceView";
import LeaveList from "./features/leave/LeaveList";
import { MyPayrollView, AdminPayrollView } from "./features/payroll/PayrollView";

import "./App.css";

function Dashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState("overview");

  const isAdmin = user?.role === "admin";

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return <ProfileView />;

      case "attendance":
        return <AttendanceView />;

      case "leave":
        return <LeaveList isAdmin={isAdmin} />;

      case "payroll":
        return isAdmin ? <AdminPayrollView /> : <MyPayrollView />;

      default:
        return (
          <div className="welcome-card">
            <div>
              <p className="eyebrow">WELCOME BACK</p>
              <h2>Hi, {user?.name || "there"} 👋</h2>
              <p>
                Manage your profile, attendance, leave and payroll
                from one place.
              </p>
            </div>

            <div className="quick-grid">
              <button onClick={() => setActiveTab("profile")}>
                <span>👤</span>
                <strong>My Profile</strong>
                <small>View & edit your details</small>
              </button>

              <button onClick={() => setActiveTab("attendance")}>
                <span>🕒</span>
                <strong>Attendance</strong>
                <small>Check in & check out</small>
              </button>

              <button onClick={() => setActiveTab("leave")}>
                <span>📅</span>
                <strong>Leave</strong>
                <small>Manage leave requests</small>
              </button>

              <button onClick={() => setActiveTab("payroll")}>
                <span>💰</span>
                <strong>Payroll</strong>
                <small>View salary information</small>
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">D</div>
          <div>
            <h1>Dayflow</h1>
            <span>HR Management</span>
          </div>
        </div>

        <nav>
          <button
            className={activeTab === "overview" ? "active" : ""}
            onClick={() => setActiveTab("overview")}
          >
            <span>⌂</span>
            Dashboard
          </button>

          <button
            className={activeTab === "profile" ? "active" : ""}
            onClick={() => setActiveTab("profile")}
          >
            <span>👤</span>
            Profile
          </button>

          <button
            className={activeTab === "attendance" ? "active" : ""}
            onClick={() => setActiveTab("attendance")}
          >
            <span>🕒</span>
            Attendance
          </button>

          <button
            className={activeTab === "leave" ? "active" : ""}
            onClick={() => setActiveTab("leave")}
          >
            <span>📅</span>
            Leave
          </button>

          <button
            className={activeTab === "payroll" ? "active" : ""}
            onClick={() => setActiveTab("payroll")}
          >
            <span>💰</span>
            Payroll
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="user-mini">
            <div className="avatar">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div>
              <strong>{user?.name || "User"}</strong>
              <span>{isAdmin ? "Administrator" : "Employee"}</span>
            </div>
          </div>

          <button className="logout-btn" onClick={onLogout}>
            ↪ Logout
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p>DAYFLOW HR</p>
            <h2>
              {activeTab === "overview"
                ? "Dashboard"
                : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h2>
          </div>

          <div className="top-user">
            <div className="avatar">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <div>
              <strong>{user?.name}</strong>
              <span>{user?.email}</span>
            </div>
          </div>
        </header>

        <section className="content-area">{renderContent()}</section>
      </main>
    </div>
  );
}

function AuthScreen({ onLoggedIn }) {
  return (
    <div className="auth-page">
      <div className="auth-brand">
        <div className="brand-icon large">D</div>
        <h1>Dayflow</h1>
        <p>Human Resource Management System</p>
      </div>

      <div className="auth-card">
        <SignupForm />
        <div className="divider">
          <span>Already have an account?</span>
        </div>
        <LoginForm onLoggedIn={onLoggedIn} />
      </div>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLoggedIn = (loggedInUser) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  if (!user) {
    return <AuthScreen onLoggedIn={handleLoggedIn} />;
  }

  return <Dashboard user={user} onLogout={handleLogout} />;
}