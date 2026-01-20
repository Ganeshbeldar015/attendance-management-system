import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarCheck,
  Edit,
  FileText,
  Search,
  Users,
} from "lucide-react";

import { AuthContext } from "../../context/AuthContext";
import Loader from "../../components/Loader";

import {
  getTeacherAttendance,
  getTeacherAssignments,
} from "../../services/teacherService";

export default function TeacherDashboard() {
  const { user } = useContext(AuthContext);

  const [loading, setLoading] = useState(true);
  const [recentAttendance, setRecentAttendance] = useState([]);
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    setLoading(true);

    const attendance = await getTeacherAttendance(user.uid, 5);
    const assignmentData = await getTeacherAssignments(user.uid);

    setRecentAttendance(attendance);
    setAssignments(assignmentData);

    setLoading(false);
  };

  if (loading) {
    return <Loader text="Loading teacher dashboard..." />;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold text-gray-800">
        Teacher Dashboard
      </h1>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          title="Assigned Subjects"
          value={assignments.length}
          icon={<Users />}
        />
        <StatCard
          title="Recent Attendance Records"
          value={recentAttendance.length}
          icon={<CalendarCheck />}
        />
      </div>

      {/* QUICK ACTIONS */}
      <div className="bg-white rounded-xl shadow p-4">
        <h2 className="text-sm font-semibold text-gray-700 mb-3">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <QuickLink
            to="/teacher/mark-attendance"
            icon={<CalendarCheck />}
            label="Mark Attendance"
          />
          <QuickLink
            to="/teacher/edit-attendance"
            icon={<Edit />}
            label="Edit Today Attendance"
          />
          <QuickLink
            to="/teacher/class-report"
            icon={<FileText />}
            label="Class Report"
          />
          <QuickLink
            to="/teacher/search-student"
            icon={<Search />}
            label="Search Student"
          />
        </div>
      </div>

      {/* ASSIGNMENTS */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <h2 className="text-sm font-semibold text-gray-700 p-4">
          My Assignments
        </h2>
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-3 text-left">Class</th>
              <th className="px-4 py-3 text-left">Subject</th>
            </tr>
          </thead>
          <tbody>
            {assignments.length === 0 ? (
              <tr>
                <td colSpan="2" className="px-4 py-6 text-center text-gray-500">
                  No assignments found
                </td>
              </tr>
            ) : (
              assignments.map((a) => (
                <tr key={a.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3">{a.className}</td>
                  <td className="px-4 py-3">{a.subjectName}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* RECENT ATTENDANCE */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <h2 className="text-sm font-semibold text-gray-700 p-4">
          Recent Attendance
        </h2>
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Class</th>
              <th className="px-4 py-3 text-left">Subject</th>
              <th className="px-4 py-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentAttendance.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-4 py-6 text-center text-gray-500">
                  No recent attendance
                </td>
              </tr>
            ) : (
              recentAttendance.map((a) => (
                <tr key={a.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3">{a.date}</td>
                  <td className="px-4 py-3">{a.className || "-"}</td>
                  <td className="px-4 py-3">{a.subjectName || "-"}</td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium
                        ${
                          a.status === "present"
                            ? "bg-emerald-100 text-emerald-700"
                            : a.status === "absent"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                    >
                      {a.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------------- SMALL COMPONENTS ---------------- */

function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white rounded-xl shadow p-4 flex items-center gap-4">
      <div className="p-3 rounded-full bg-emerald-100 text-emerald-700">
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-xl font-semibold text-gray-800">{value}</p>
      </div>
    </div>
  );
}

function QuickLink({ to, icon, label }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50"
    >
      <div className="text-emerald-600">{icon}</div>
      <span className="text-sm font-medium text-gray-700">{label}</span>
    </Link>
  );
}
