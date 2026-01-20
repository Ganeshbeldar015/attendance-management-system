import { useContext, useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { FileDown } from "lucide-react";
import { db } from "../../services/firebase";
import { AuthContext } from "../../context/AuthContext";
import Loader from "../../components/common/Loader";

export default function AttendanceReport() {
  const { user } = useContext(AuthContext);

  const [attendance, setAttendance] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    setLoading(true);

    // fetch subjects
    const subjectSnap = await getDocs(collection(db, "subjects"));
    const subjectList = subjectSnap.docs.map(d => ({
      id: d.id,
      ...d.data(),
    }));
    setSubjects(subjectList);

    // fetch student attendance
    const q = query(
      collection(db, "attendance"),
      where("studentId", "==", user.uid)
    );

    const attSnap = await getDocs(q);
    setAttendance(attSnap.docs.map(d => d.data()));

    setLoading(false);
  };

  // calculate percentage
  const getPercentage = (subjectId) => {
    const subjectAttendance = attendance.filter(
      (a) => a.subjectId === subjectId
    );

    if (subjectAttendance.length === 0) return 0;

    const presentCount = subjectAttendance.filter(
      (a) => a.status === "present"
    ).length;

    return Math.round(
      (presentCount / subjectAttendance.length) * 100
    );
  };

  if (loading) {
    return <Loader text="Loading attendance report..." />;
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold text-gray-800">
        Attendance Report
      </h1>

      {/* Table */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-3 text-left">Subject</th>
              <th className="px-4 py-3 text-left">Total Classes</th>
              <th className="px-4 py-3 text-left">Present</th>
              <th className="px-4 py-3 text-left">Percentage</th>
              <th className="px-4 py-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {subjects.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-4 py-6 text-center text-gray-500">
                  No subjects found
                </td>
              </tr>
            ) : (
              subjects.map((sub) => {
                const subjectAttendance = attendance.filter(
                  (a) => a.subjectId === sub.id
                );
                const presentCount = subjectAttendance.filter(
                  (a) => a.status === "present"
                ).length;
                const percentage = getPercentage(sub.id);

                return (
                  <tr key={sub.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">
                      {sub.name}
                    </td>
                    <td className="px-4 py-3">
                      {subjectAttendance.length}
                    </td>
                    <td className="px-4 py-3">
                      {presentCount}
                    </td>
                    <td className="px-4 py-3">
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
                        {percentage >= 75 ? "Good" : "Low"}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Export Buttons (future ready) */}
      <div className="flex gap-3">
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          <FileDown size={18} />
          Download PDF
        </button>

        <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
          <FileDown size={18} />
          Download Excel
        </button>
      </div>
    </div>
  );
}
