import { useContext, useEffect, useMemo, useState } from "react";
import { collection, getDocs, query, where, orderBy, limit } from "firebase/firestore";
import {
  CalendarCheck,
  AlertTriangle,
  FileText,
  Bell,
} from "lucide-react";
import { db } from "../../services/firebase";
import { AuthContext } from "../../context/AuthContext";
import Loader from "../../components/common/Loader";
import AttendanceChart from "../../components/charts/AttendanceChart";
import { Link } from "react-router-dom";

export default function StudentDashboard() {
  const { user } = useContext(AuthContext);

  const [loading, setLoading] = useState(true);
  const [attendance, setAttendance] = useState([]);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);

    // All attendance for student
    const qAll = query(
      collection(db, "attendance"),
      where("studentId", "==", user.uid)
    );
    const allSnap = await getDocs(qAll);
    const all = allSnap.docs.map(d => ({ id: d.id, ...d.data() }));
    setAttendance(all);

    // Recent attendance (last 5)
    const qRecent = query(
      collection(db, "attendance"),
      where("studentId", "==", user.uid),
      orderBy("date", "desc"),
      limit(5)
    );
    const recentSnap = await getDocs(qRecent);
    setRecent(recentSnap.docs.map(d => ({ id: d.id, ...d.data() })));

    setLoading(false);
  };

  const stats = useMemo(() => {
    const total = attendance.length;
    const present = attendance.filter(a => a.status === "present").length;
    const absent = attendance.filter(a => a.status === "absent").length;
    const late = attendance.filter(a => a.status === "late").length;
    const percentage = total ? Math.round((present / total) * 100) : 0;

    return { total, present, absent, late, percentage };
  }, [attendance]);

  const chartData = useMemo(
    () => ([
      { name: "Present", value: stats.present, key: "present" },
      { name: "Absent", value: stats.absent, key: "absent" },
      { name: "Late", value: stats.late, key: "late" },
    ]),
    [stats]
  );

  if (loading) {
    return <Loader text="Loading student dashboard..." />;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold text-gray-800">
        Student Dashboard
      </h1>

      {/* Alerts */}
      {stats.percentage < 75 && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 flex items-center gap-3">
          <AlertTriangle />
          <p className="text-sm">
            Your overall attendance is <b>{stats.percentage}%</b>. Minimum required is 75%.
          </p>
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={<CalendarCheck />}
          title="Total Classes"
          value={stats.total}
          color="blue"
        />
        <StatCard
          icon={<CalendarCheck />}
          title="Present"
          value={stats.present}
          color="emerald"
        />
        <StatCard
          icon={<CalendarCheck />}
          title="Absent"
          value={stats.absent}
          color="red"
        />
        <StatCard
          icon={<CalendarCheck />}
          title="Late"
          value={stats.late}
          color="yellow"
        />
      </div>

      {/* Chart + Quick Links */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AttendanceChart data={chartData} />

        <div className="bg-white rounded-xl shadow p-4">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <QuickLink
              to="/student/attendance"
              icon={<CalendarCheck />}
              label="View Attendance"
            />
            <QuickLink
              to="/student/report"
              icon={<FileText />}
              label="Attendance Report"
            />
            <QuickLink
              to="/student/notifications"
              icon={<Bell />}
              label="Notifications"
            />
            <QuickLink
              to="/student/profile"
              icon={<FileText />}
              label="My Profile"
            />
          </div>
        </div>
      </div>

      {/* Recent Attendance */}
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

/* ----------------- Small Components ----------------- */

function StatCard({ icon, title, value, color }) {
  const colors = {
    emerald: "bg-emerald-100 text-emerald-700",
    blue: "bg-blue-100 text-blue-700",
    red: "bg-red-100 text-red-700",
    yellow: "bg-yellow-100 text-yellow-700",
  };

  return (
    <div className="bg-white rounded-xl shadow p-4 flex items-center gap-4">
      <div className={`p-3 rounded-full ${colors[color]}`}>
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
