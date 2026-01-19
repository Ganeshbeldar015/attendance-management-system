import { useEffect, useState } from "react";
import {
  Users,
  UserCog,
  BookOpen,
  CalendarCheck,
} from "lucide-react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../services/firebase";
import Loader from "../../components/common/Loader";
import AttendanceChart from "../../components/charts/AttendanceChart";

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
    classes: 0,
    attendance: 0,
  });

  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);

    try {
      const studentsSnap = await getDocs(collection(db, "students"));
      const teachersSnap = await getDocs(collection(db, "teachers"));
      const classesSnap = await getDocs(collection(db, "classes"));
      const attendanceSnap = await getDocs(collection(db, "attendance"));

      setStats({
        students: studentsSnap.size,
        teachers: teachersSnap.size,
        classes: classesSnap.size,
        attendance: attendanceSnap.size,
      });

      // Simple attendance analytics
      let present = 0;
      let absent = 0;
      let late = 0;

      attendanceSnap.forEach((doc) => {
        const status = doc.data().status;
        if (status === "present") present++;
        else if (status === "absent") absent++;
        else if (status === "late") late++;
      });

      setChartData([
        { name: "Present", value: present, key: "present" },
        { name: "Absent", value: absent, key: "absent" },
        { name: "Late", value: late, key: "late" },
      ]);
    } catch (error) {
      console.error("Dashboard error:", error);
    }

    setLoading(false);
  };

  if (loading) {
    return <Loader text="Loading admin dashboard..." />;
  }

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <h1 className="text-xl font-semibold text-gray-800">
        Admin Dashboard
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={<Users />}
          title="Students"
          value={stats.students}
          color="emerald"
        />
        <StatCard
          icon={<UserCog />}
          title="Teachers"
          value={stats.teachers}
          color="blue"
        />
        <StatCard
          icon={<BookOpen />}
          title="Classes"
          value={stats.classes}
          color="purple"
        />
        <StatCard
          icon={<CalendarCheck />}
          title="Attendance Records"
          value={stats.attendance}
          color="orange"
        />
      </div>

      {/* Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AttendanceChart data={chartData} />

        {/* Quick Info */}
        <div className="bg-white rounded-xl shadow p-4">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">
            Quick Admin Actions
          </h2>

          <ul className="space-y-2 text-sm text-gray-600">
            <li>✔ Add / Manage Students</li>
            <li>✔ Approve Teachers</li>
            <li>✔ Manage Academic Year</li>
            <li>✔ Generate Attendance Reports</li>
            <li>✔ Block / Activate Users</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ---------------- STAT CARD COMPONENT ---------------- */

function StatCard({ icon, title, value, color }) {
  const colors = {
    emerald: "bg-emerald-100 text-emerald-700",
    blue: "bg-blue-100 text-blue-700",
    purple: "bg-purple-100 text-purple-700",
    orange: "bg-orange-100 text-orange-700",
  };

  return (
    <div className="bg-white rounded-xl shadow p-4 flex items-center gap-4">
      <div className={`p-3 rounded-full ${colors[color]}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-xl font-semibold text-gray-800">
          {value}
        </p>
      </div>
    </div>
  );
}
