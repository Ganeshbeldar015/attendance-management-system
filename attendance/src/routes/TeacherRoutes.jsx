import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "../components/common/ProtectedRoute";

/* Teacher Pages */
import TeacherDashboard from "../pages/teacher/TeacherDashboard";
import MarkAttendance from "../pages/teacher/MarkAttendance";
import EditAttendance from "../pages/teacher/EditAttendance";
import ClassReport from "../pages/teacher/ClassReport";
import SearchStudent from "../pages/teacher/SearchStudent";

export default function TeacherRoutes() {
  return (
    <ProtectedRoute allowedRoles={["teacher"]}>
      <Routes>
        {/* Default */}
        <Route index element={<Navigate to="dashboard" replace />} />

        {/* Dashboard */}
        <Route path="dashboard" element={<TeacherDashboard />} />

        {/* Attendance */}
        <Route path="mark-attendance" element={<MarkAttendance />} />
        <Route path="edit-attendance" element={<EditAttendance />} />

        {/* Reports */}
        <Route path="class-report" element={<ClassReport />} />

        {/* Search */}
        <Route path="search-student" element={<SearchStudent />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="dashboard" replace />} />
      </Routes>
    </ProtectedRoute>
  );
}
