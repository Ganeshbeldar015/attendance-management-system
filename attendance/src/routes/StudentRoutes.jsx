import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "../components/common/ProtectedRoute";

/* Student Pages */
import StudentDashboard from "../pages/student/StudentDashboard";
import AttendanceView from "../pages/student/AttendanceView";
import AttendanceReport from "../pages/student/AttendanceReport";
import Notifications from "../pages/student/Notifications";
import Profile from "../pages/student/Profile";

export default function StudentRoutes() {
  return (
    <ProtectedRoute allowedRoles={["student"]}>
      <Routes>
        {/* Default */}
        <Route index element={<Navigate to="dashboard" replace />} />

        {/* Dashboard */}
        <Route path="dashboard" element={<StudentDashboard />} />

        {/* Attendance */}
        <Route path="attendance" element={<AttendanceView />} />
        <Route path="report" element={<AttendanceReport />} />

        {/* Notifications */}
        <Route path="notifications" element={<Notifications />} />

        {/* Profile */}
        <Route path="profile" element={<Profile />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="dashboard" replace />} />
      </Routes>
    </ProtectedRoute>
  );
}
