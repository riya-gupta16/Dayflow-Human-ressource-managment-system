# Dayflow

**Dayflow** is a full-stack employee management system designed to simplify and centralize everyday HR and workforce operations.

The platform brings together **authentication, employee profiles, leave management, attendance tracking, and payroll** into a single web application.

---

## 🚀 Features

### 🔐 Authentication & Authorization

* User registration and login
* JWT-based authentication
* Role-based access control
* Separate employee and admin functionality
* Secure authenticated API requests

### 👤 Employee Profiles

* Employee profile management
* Personal and professional information
* Role-based access to profile data

### 🏖️ Leave Management

* Apply for leave
* View personal leave requests
* Admin approval/rejection
* Leave balance validation
* Leave conflict/overlap detection
* Automatic leave-balance deduction after approval

### 🕐 Attendance Management

* Employee check-in and check-out
* Daily attendance tracking
* Weekly attendance views
* Admin attendance monitoring
* Automatic prevention of check-in when approved leave covers the current day

### 💰 Payroll

* Employee payroll information
* Payroll-related calculations and records
* Admin access to payroll management

---

# 🛠️ Tech Stack

## Frontend

* React
* Vite
* Axios
* JavaScript
* CSS

## Backend

* Node.js
* Express.js
* JWT
* Mongoose

## Database

* MongoDB
* MongoDB Atlas supported

---

# 📁 Project Structure

```text
Dayflow/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── profile/
│   │   │   ├── leave/
│   │   │   ├── attendance/
│   │   │   └── payroll/
│   │   │
│   │   ├── shared/
│   │   └── App.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# ⚙️ Getting Started

## Prerequisites

Make sure you have installed:

* Node.js
* npm
* MongoDB, or a MongoDB Atlas account

---

## 1. Clone the Repository

```bash
git clone <repository-url>
cd Dayflow
```

---

# 🔧 Backend Setup

Navigate to the backend:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create your environment file:

```bash
cp .env.example .env
```

Configure the environment variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Start the backend:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5000
```

---

# 💻 Frontend Setup

Open another terminal and navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

If Axios is not already installed:

```bash
npm install axios
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Vite will provide the local development URL in the terminal.

---

# 🔑 Authentication

Dayflow uses **JWT authentication**.

After a successful login, the frontend stores the token using:

```js
localStorage.setItem("token", token);
```

Authenticated API requests use this token to identify the current user.

The JWT payload follows the structure:

```json
{
  "id": "USER_ID",
  "role": "employee"
}
```

Supported roles include:

```text
employee
admin
```

---

# 🔗 API Structure

The backend API is organized by feature:

```text
/api/auth
/api/profile
/api/leave
/api/attendance
/api/payroll
```

### Authentication

```text
POST /api/auth/signup
POST /api/auth/login
```

### Profile

```text
GET  /api/profile/...
PATCH /api/profile/...
```

### Leave

```text
POST  /api/leave/apply
GET   /api/leave/my
GET   /api/leave/all
PATCH /api/leave/:id/status
```

### Attendance

```text
POST /api/attendance/checkin
POST /api/attendance/checkout
GET  /api/attendance/my?range=daily
GET  /api/attendance/my?range=weekly
GET  /api/attendance/all?date=YYYY-MM-DD
```

### Payroll

```text
/api/payroll/...
```

The exact request and response structures are defined by the corresponding backend routes.

---

# 🔄 Core Workflows

## Leave Workflow

```text
Employee
   ↓
Apply for Leave
   ↓
Validate Leave Balance
   ↓
Check Date Conflicts
   ↓
Pending Request
   ↓
Admin Review
   ↓
┌───────────────┐
│               │
Approve       Reject
│               │
↓               ↓
Deduct         Balance
Balance        Unchanged
```

Leave balance is deducted **only after approval**.

---

## Attendance + Leave Integration

Dayflow prevents contradictory attendance records.

```text
Employee attempts Check-in
          ↓
Check approved leave for today
          ↓
     ┌────┴────┐
     │         │
   Leave     No Leave
   exists
     │         │
     ↓         ↓
  Block      Allow
 Check-in   Check-in
```

This ensures that an employee cannot accidentally check in on a day for which approved leave already exists.

---

# 👥 User Roles

## Employee

Employees can:

* Log in
* View and manage their profile
* Apply for leave
* View leave requests
* Check leave status
* Check in and check out
* View attendance
* Access their payroll information

## Admin

Admins can:

* Manage employee-related information
* Review leave requests
* Approve or reject leave
* View employee attendance
* Manage payroll-related information
* Access administrative functionality

---

# 🔒 Security

Dayflow uses several mechanisms to protect application data:

* JWT-based authentication
* Protected API routes
* Role-based authorization
* Environment variables for sensitive configuration
* Server-side validation
* MongoDB data persistence

> Never commit `.env` files, JWT secrets, database credentials, or other sensitive configuration to the repository.

---

# 🌱 Environment Variables

### Backend

```env
MONGO_URI=
JWT_SECRET=
PORT=5000
```

### Frontend

```env
VITE_API_URL=http://localhost:5000/api
```

---

# 🧪 Development Authentication

If the real authentication system is not yet available, a temporary development route can be used to generate a test JWT:

```http
POST /api/dev/seed-and-login
```

Example:

```json
{
  "role": "employee"
}
```

or:

```json
{
  "role": "admin"
}
```

The returned token can temporarily be stored in the browser:

```js
localStorage.setItem("token", "PASTE_TOKEN_HERE");
```

### ⚠️ Important

This route is intended **only for development and testing**.

Once the production authentication system is implemented, remove the development route and use:

```text
/api/auth/login
```

---

# 🤝 Team Integration

Dayflow is designed to allow different modules to be developed independently while sharing common authentication and user contracts.

Important shared User fields include:

```text
_id
role
leaveBalance
```

The authentication system must provide JWTs containing:

```json
{
  "id": "USER_ID",
  "role": "employee"
}
```

The frontend must store the JWT at:

```js
localStorage.setItem("token", token);
```

These shared contracts allow the authentication, profile, leave, attendance, and payroll modules to work together without duplicating authentication logic.

---

# 📌 Development Guidelines

When adding new functionality:

1. Keep frontend features organized by domain.
2. Keep backend routes separated by feature.
3. Validate important business rules on the backend.
4. Do not rely solely on frontend validation.
5. Protect authenticated routes with JWT middleware.
6. Apply role-based authorization where required.
7. Keep shared API configuration in the common API client.
8. Never commit secrets or credentials.



---

# 🧑‍💻 Running the Full Project

Open two terminals.

### Terminal 1 — Backend

```bash
cd backend
npm install
npm run dev
```

### Terminal 2 — Frontend

```bash
cd frontend
npm install
npm run dev
```

Make sure MongoDB is running and both `.env` files are correctly configured.

---

# 📄 License

This project was developed as a collaborative software project. Add the appropriate license here if the project is being distributed publicly.

