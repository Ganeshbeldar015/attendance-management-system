import { useContext, useEffect, useState } from "react";
import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import { CheckCircle, XCircle, Clock } from "lucide-react";
import { db } from "../../services/firebase";
import { AuthContext } from "../../context/AuthContext";
import Loader from "../../components/common/Loader";

export default function AttendanceView() {
  const { user } = useContext(AuthContext);

  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    setLoading(true);

    const q = query(
      collection(db, "attendance"),
      where("studentId", "==", user.uid),
      orderBy("date", "desc")
    );

    const snap = await getDocs(q);

    setAttendance(
      snap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
    );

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
              attendance.map((item) => (
                <tr
                  key={item.id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="px-4 py-3">
                    {item.date}
                  </td>

                  <td className="px-4 py-3">
                    {item.subjectName || "—"}
                  </td>

                  <td className="px-4 py-3 text-center">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium
                        ${
                          item.status === "present"
                            ? "bg-emerald-100 text-emerald-700"
                            : item.status === "absent"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                    >
                      {item.status === "present" && <CheckCircle size={14} />}
                      {item.status === "absent" && <XCircle size={14} />}
                      {item.status === "late" && <Clock size={14} />}
                      {item.status.toUpperCase()}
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
