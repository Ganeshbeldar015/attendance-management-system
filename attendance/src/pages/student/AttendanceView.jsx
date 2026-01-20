import { useContext, useEffect, useState } from "react";
import { CheckCircle, XCircle, Clock } from "lucide-react";

import { AuthContext } from "../../context/AuthContext";
import Loader from "../../components/Loader";
import { getStudentAttendance } from "../../services/studentService";

export default function AttendanceView() {
  const { user } = useContext(AuthContext);

  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAttendance();
  }, []);

  const loadAttendance = async () => {
    setLoading(true);
    const data = await getStudentAttendance(user.uid);
    setAttendance(data);
    setLoading(false);
  };

  if (loading) {
    return <Loader text="Loading attendance history..." />;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold text-gray-800">
        Attendance History
      </h1>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Subject</th>
              <th className="px-4 py-3 text-center">Status</th>
            </tr>
          </thead>

          <tbody>
            {attendance.length === 0 ? (
              <tr>
                <td
                  colSpan="3"
                  className="px-4 py-6 text-center text-gray-500"
                >
                  No attendance records found
                </td>
              </tr>
            ) : (
              attendance.map((a) => (
                <tr
                  key={a.id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="px-4 py-3">
                    {a.date}
                  </td>

                  <td className="px-4 py-3">
                    {a.subjectName || "-"}
                  </td>

                  <td className="px-4 py-3 text-center">
                    <StatusBadge status={a.status} />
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

/* ---------------- STATUS BADGE ---------------- */

function StatusBadge({ status }) {
  if (status === "present") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
        <CheckCircle size={14} />
        PRESENT
      </span>
    );
  }

  if (status === "absent") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
        <XCircle size={14} />
        ABSENT
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
      <Clock size={14} />
      LATE
    </span>
  );
}
