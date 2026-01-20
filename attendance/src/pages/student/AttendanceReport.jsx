import { useContext, useEffect, useState } from "react";
import { FileDown } from "lucide-react";

import { AuthContext } from "../../context/AuthContext";
import Loader from "../../components/Loader";

import {
  getStudentAttendance,
  getStudentAttendanceBySubject,
} from "../../services/studentService";

export default function AttendanceReport() {
  const { user } = useContext(AuthContext);

  const [loading, setLoading] = useState(true);
  const [attendance, setAttendance] = useState([]);
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    loadReport();
  }, []);

  const loadReport = async () => {
    setLoading(true);

    const data = await getStudentAttendance(user.uid);
    setAttendance(data);

    // extract unique subjects
    const uniqueSubjects = [
      ...new Map(
        data.map((a) => [
          a.subjectId,
          { subjectId: a.subjectId, subjectName: a.subjectName },
        ])
      ).values(),
    ];

    setSubjects(uniqueSubjects);
    setLoading(false);
  };

  const calculatePercentage = (subjectId) => {
    const records = attendance.filter(
      (a) => a.subjectId === subjectId
    );

    if (!records.length) return 0;

    const present = records.filter(
      (a) => a.status === "present"
    ).length;

    return Math.round((present / records.length) * 100);
  };

  if (loading) {
    return <Loader text="Loading attendance report..." />;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold text-gray-800">
        Attendance Report
      </h1>

      {/* REPORT TABLE */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-3 text-left">Subject</th>
              <th className="px-4 py-3 text-center">Total</th>
              <th className="px-4 py-3 text-center">Present</th>
              <th className="px-4 py-3 text-center">Percentage</th>
              <th className="px-4 py-3 text-center">Status</th>
            </tr>
          </thead>

          <tbody>
            {subjects.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-4 py-6 text-center text-gray-500">
                  No attendance data available
                </td>
              </tr>
            ) : (
              subjects.map((s) => {
                const records = attendance.filter(
                  (a) => a.subjectId === s.subjectId
                );
                const present = records.filter(
                  (a) => a.status === "present"
                ).length;
                const percentage = calculatePercentage(s.subjectId);

                return (
                  <tr key={s.subjectId} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">
                      {s.subjectName || "-"}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {records.length}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {present}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {percentage}%
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium
                          ${
                            percentage >= 75
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-red-100 text-red-700"
                          }`}
                      >
                        {percentage >= 75 ? "GOOD" : "LOW"}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* EXPORT (READY) */}
      <div className="flex gap-3">
        <button
          onClick={() => alert("PDF export coming soon")}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <FileDown size={18} />
          Download PDF
        </button>

        <button
          onClick={() => alert("Excel export coming soon")}
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          <FileDown size={18} />
          Download Excel
        </button>
      </div>
    </div>
  );
}
