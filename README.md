# Dayflow - Person A Starter (Leave + Attendance)

## Stack
Node.js + Express + MongoDB (Mongoose) backend, React (Vite) frontend.

## Folder structure
```
backend/            <- run this as its own Node project
frontend-src/        <- copy these folders INTO your existing Vite project's src/
```

## Backend setup
```
cd backend
npm install
cp .env.example .env    # then fill in MONGO_URI and JWT_SECRET
npm run dev
```
Needs a local MongoDB running, or use a free MongoDB Atlas connection string in `MONGO_URI`.

## Getting a test token (before Person B's real auth exists)
Since Auth isn't built yet, use the temporary dev route to get a working JWT:
```
POST http://localhost:5000/api/dev/seed-and-login
Body: { "role": "employee" }   or   { "role": "admin" }
```
This creates a test user and returns a token. In the frontend, run once in browser console:
```js
localStorage.setItem("token", "PASTE_TOKEN_HERE")
```
Then Leave/Attendance API calls will authenticate correctly.

**Delete `routes/devRoutes.js` and its line in `server.js` once Person B's real
`/api/auth/login` is working** - update the frontend to store the real token instead.

## Frontend setup
1. Copy `frontend-src/features/leave`, `frontend-src/features/attendance`, and
   `frontend-src/shared/apiClient.js` into your Vite project's `src/` folder.
2. `npm install axios` in your frontend project.
3. Add to your Vite project's `.env`:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```
4. Import and use the components, e.g.:
   ```jsx
   import LeaveForm from "./features/leave/LeaveForm";
   import LeaveList from "./features/leave/LeaveList";
   import AttendanceView from "./features/attendance/AttendanceView";

   // Employee dashboard
   <LeaveForm onApplied={() => window.location.reload()} />
   <LeaveList />
   <AttendanceView />

   // Admin dashboard
   <LeaveList isAdmin />
   ```

## Contract Person B needs to follow
- `User` model fields (see `backend/models/User.js`) - don't remove/rename fields
  Person A depends on: `leaveBalance`, `role`, `_id`.
- JWT payload must be `{ id, role }` - matches `middleware/auth.js`.
- Frontend must store the token as `localStorage.setItem("token", token)` -
  `shared/apiClient.js` reads it from there.
- Mount your routes in `server.js` alongside the existing ones:
  ```js
  app.use("/api/auth", authRoutes);
  app.use("/api/profile", profileRoutes);
  app.use("/api/payroll", payrollRoutes);
  ```

## What's implemented (workflow logic, not just CRUD)
- **Leave**: balance check before submission, overlap/conflict detection,
  balance auto-deducted only on approval.
- **Attendance**: check-in blocked automatically if employee has approved
  leave covering today (the attendance-leave reconciliation from the problem statement).

## API endpoints
```
POST   /api/leave/apply
GET    /api/leave/my
GET    /api/leave/all          (admin)
PATCH  /api/leave/:id/status   (admin)

POST   /api/attendance/checkin
POST   /api/attendance/checkout
GET    /api/attendance/my?range=weekly|daily
GET    /api/attendance/all?date=YYYY-MM-DD   (admin)
```
