import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarCheck,
  AlertTriangle,
  FileText,
  Bell,
  User,
} from "lucide-react";

import { AuthContext } from "../../context/AuthContext";
import Loader from "../../components/Loader";
import AttendanceChart from "../../components/charts/AttendanceChart";

import {
  getStudentAttendanceSummary,
  getStudentAttendance,
} from "../../services/studentService";

export default function StudentDashboard() {
  const { user } = useContext(AuthContext);

  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState(null);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    setLoading(true);

    const summaryData = await getStudentAttendanceSummary(user.uid);
    const attendanceData = await getStudentAttendance(user.uid);

    setSummary(summaryData);
    setRecent(attendanceData.slice(0, 5)); // recent 5
    setLoading(false);
  };

  if (loading) {
    return <Loader text="Loading student dashboard..." />;
  }

  const chartData = [
    { name: "Present", value: summary.present },
    { name: "Absent", value: summary.absent },
    { name: "Late", value: summary.late },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold text-gray-800">
        Student Dashboard
      </h1>

      {/* LOW ATTENDANCE ALERT */}
      {summary.percentage < 75 && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 flex items-center gap-3">
          <AlertTriangle />
          <p className="text-sm">
            Your attendance is <b>{summary.percentage}%</b>. Minimum required is 75%.
          </p>
        </div>
      )}

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Classes" value={summary.total} />
        <StatCard title="Present" value={summary.present} color="emerald" />
        <StatCard title="Absent" value={summary.absent} color="red" />
        <StatCard title="Late" value={summary.late} color="yellow" />
      </div>

      {/* CHART + QUICK LINKS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AttendanceChart data={chartData} />

        <div className="bg-white rounded-xl shadow p-4">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <QuickLink to="/student/attendance" icon={<CalendarCheck />} label="View Attendance" />
            <QuickLink to="/student/report" icon={<FileText />} label="Attendance Report" />
            <QuickLink to="/student/notifications" icon={<Bell />} label="Notifications" />
            <QuickLink to="/student/profile" icon={<User />} label="My Profile" />
          </div>
        </div>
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
              <th className="px-4 py-3 text-left">Subject</th>
              <th className="px-4 py-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {recent.length === 0 ? (
              <tr>
                <td colSpan="3" className="px-4 py-6 text-center text-gray-500">
                  No recent records
                </td>
              </tr>
            ) : (
              recent.map((r) => (
                <tr key={r.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3">{r.date}</td>
                  <td className="px-4 py-3">{r.subjectName || "-"}</td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium
                        ${
                          r.status === "present"
                            ? "bg-emerald-100 text-emerald-700"
                            : r.status === "absent"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                    >
                      {r.status.toUpperCase()}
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

function StatCard({ title, value, color = "blue" }) {
  const colors = {
    blue: "text-blue-600",
    emerald: "text-emerald-600",
    red: "text-red-600",
    yellow: "text-yellow-600",
  };

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <p className="text-sm text-gray-500">{title}</p>
      <p className={`text-2xl font-semibold ${colors[color]}`}>
        {value}
      </p>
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
