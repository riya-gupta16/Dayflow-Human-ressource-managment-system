# Dayflow - Person B Starter (Auth + Profile + Payroll)

## Stack
Node.js + Express + MongoDB (Mongoose) backend, React (Vite) frontend.
Same stack as Person A's starter - built to merge cleanly.

## Backend setup
```
cd backend
npm install
cp .env.example .env    # fill in MONGO_URI and JWT_SECRET (use the SAME JWT_SECRET as Person A!)
npm run dev
```

## What's implemented (workflow logic, not just CRUD)
- **Signup**: password strength rule (8+ chars, letter + number), duplicate email/employeeId check,
  email verification token generated (real email sending is stubbed - link is logged to console for now).
- **Login**: blocks login until email is verified, returns JWT with `{ id, role }` payload.
- **Profile**: employees can only edit `phone`, `address`, `profilePicUrl` - everything else is admin-only.
- **Payroll**: read-only for employees, admin can create/update salary structure;
  `netSalary` is auto-calculated (base + allowances - deductions) on every save.

## API endpoints
```
POST   /api/auth/signup
GET    /api/auth/verify-email/:token
POST   /api/auth/login

GET    /api/profile/me
PATCH  /api/profile/me
GET    /api/profile/all        (admin)
PATCH  /api/profile/:id        (admin)

GET    /api/payroll/me
GET    /api/payroll/all        (admin)
PATCH  /api/payroll/:employeeId (admin)
```

## Testing without a frontend yet
1. Signup: `POST /api/auth/signup` with `{ employeeId, name, email, password, role }`
2. Check your terminal for the `[EMAIL STUB]` log line with the verification link
3. Hit that verify-email URL's token via `GET /api/auth/verify-email/:token` (Postman/curl is fine)
4. Login: `POST /api/auth/login` with `{ email, password }` → returns a real token
5. Use that token as `Authorization: Bearer <token>` for profile/payroll routes

## Frontend setup
1. Copy `frontend-src/features/auth`, `frontend-src/features/profile`, `frontend-src/features/payroll`,
   and `frontend-src/shared/apiClient.js` into your Vite project's `src/`.
2. `npm install axios` if not already installed.
3. Add to your frontend `.env`:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```
4. Example usage:
   ```jsx
   import LoginForm from "./features/auth/LoginForm";
   import SignupForm from "./features/auth/SignupForm";
   import ProfileView from "./features/profile/ProfileView";
   import { MyPayrollView, AdminPayrollView } from "./features/payroll/PayrollView";

   // Employee dashboard
   <ProfileView />
   <MyPayrollView />

   // Admin dashboard
   <AdminPayrollView />
   ```

---

## MERGING WITH PERSON A - do this together, not solo

You both built against the same `User` model and JWT contract, so merging is mostly additive.
Steps to combine into the single shared repo:

1. **Backend folders** — copy Person A's `controllers/leaveController.js`,
   `controllers/attendanceController.js`, `models/Leave.js`, `models/Attendance.js`,
   `routes/leaveRoutes.js`, `routes/attendanceRoutes.js` into this backend's matching folders.
   No conflicts expected - different files entirely.

2. **`models/User.js`** — Person B added a `verificationToken` field. Make sure the merged
   version keeps both that field AND Person A's `leaveBalance` field. Compare both versions
   before merging, don't just overwrite.

3. **`server.js`** — merge both files' route mounts into one:
   ```js
   app.use("/api/auth", authRoutes);
   app.use("/api/profile", profileRoutes);
   app.use("/api/payroll", payrollRoutes);
   app.use("/api/leave", leaveRoutes);
   app.use("/api/attendance", attendanceRoutes);
   ```
   Delete Person A's temporary `routes/devRoutes.js` and its mount line now that real auth exists.

4. **Frontend** — both feature folders live side by side under `src/features/`
   (`auth`, `profile`, `payroll`, `leave`, `attendance`) with one shared `apiClient.js`.
   Build your Employee and Admin dashboard components that import from both.

5. **Do this merge as a PR, together on a call if possible** - since `models/User.js` and
   `server.js` are the only two files both of you touched, review those two diffs carefully.
