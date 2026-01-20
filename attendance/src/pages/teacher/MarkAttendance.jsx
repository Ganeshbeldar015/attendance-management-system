import { useEffect, useState, useContext } from "react";
import {
  collection,
  getDocs,
  addDoc,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";
import { CheckCircle, XCircle, Clock, Save } from "lucide-react";
import { db } from "../../services/firebase";
import Loader from "../../components/common/Loader";
import { AuthContext } from "../../context/AuthContext";

export default function MarkAttendance() {
  const { user } = useContext(AuthContext);

  const today = new Date().toISOString().split("T")[0];

  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);

  const [classId, setClassId] = useState("");
  const [subjectId, setSubjectId] = useState("");

  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchMetaData();
  }, []);

  const fetchMetaData = async () => {
    setLoading(true);

    const classSnap = await getDocs(collection(db, "classes"));
    const subjectSnap = await getDocs(collection(db, "subjects"));

    setClasses(classSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    setSubjects(subjectSnap.docs.map(d => ({ id: d.id, ...d.data() })));

    setLoading(false);
  };

  const loadStudents = async () => {
    if (!classId) return;

    setLoading(true);

    // Check if attendance already exists for today
    const checkQuery = query(
      collection(db, "attendance"),
      where("classId", "==", classId),
      where("subjectId", "==", subjectId),
      where("date", "==", today)
    );

    const existingSnap = await getDocs(checkQuery);

    if (!existingSnap.empty) {
      alert("Attendance already marked for today.");
      setLoading(false);
      return;
    }

    const studentSnap = await getDocs(
      query(
        collection(db, "students"),
        where("classId", "==", classId),
        where("active", "==", true)
      )
    );

    setStudents(studentSnap.docs.map(d => ({ id: d.id, ...d.data() })));

    setAttendance(
      studentSnap.docs.map((s) => ({
        studentId: s.id,
        studentName: s.name,
        rollNo: s.rollNo,
        status: "present",
      }))
    );

    setLoading(false);
  };

  const updateStatus = (studentId, status) => {
    setAttendance((prev) =>
      prev.map((a) =>
        a.studentId === studentId ? { ...a, status } : a
      )
    );
  };

  const saveAttendance = async () => {
    if (!classId || !subjectId || attendance.length === 0) return;

    setSaving(true);

    for (const record of attendance) {
      await addDoc(collection(db, "attendance"), {
        ...record,
        classId,
        subjectId,
        teacherId: user.uid,
        date: today,
        createdAt: serverTimestamp(),
      });
    }

    setSaving(false);
    alert("Attendance marked successfully!");
    setAttendance([]);
  };

  if (loading) {
    return <Loader text="Loading attendance form..." />;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold text-gray-800">
        Mark Attendance
      </h1>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow grid grid-cols-1 md:grid-cols-3 gap-4">
        <select
          value={classId}
          onChange={(e) => setClassId(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm"
        >
          <option value="">Select Class</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={subjectId}
          onChange={(e) => setSubjectId(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm"
        >
          <option value="">Select Subject</option>
          {subjects
            .filter(s => !classId || s.classId === classId)
            .map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
        </select>

        <button
          onClick={loadStudents}
          className="bg-emerald-600 text-white rounded-lg px-4 py-2 hover:bg-emerald-700"
        >
          Load Students
        </button>
      </div>

      {/* Attendance Table */}
      {attendance.length > 0 && (
        <div className="bg-white rounded-xl shadow overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-3 text-left">Roll No</th>
                <th className="px-4 py-3 text-left">Student Name</th>
                <th className="px-4 py-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map((a) => (
                <tr key={a.studentId} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3">{a.rollNo}</td>
                  <td className="px-4 py-3">{a.studentName}</td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => updateStatus(a.studentId, "present")}
                        className={`p-2 rounded-lg ${
                          a.status === "present"
                            ? "bg-emerald-600 text-white"
                            : "text-emerald-600 hover:bg-emerald-50"
                        }`}
                      >
                        <CheckCircle size={16} />
                      </button>

                      <button
                        onClick={() => updateStatus(a.studentId, "absent")}
                        className={`p-2 rounded-lg ${
                          a.status === "absent"
                            ? "bg-red-600 text-white"
                            : "text-red-600 hover:bg-red-50"
                        }`}
                      >
                        <XCircle size={16} />
                      </button>

                      <button
                        onClick={() => updateStatus(a.studentId, "late")}
                        className={`p-2 rounded-lg ${
                          a.status === "late"
                            ? "bg-yellow-500 text-white"
                            : "text-yellow-600 hover:bg-yellow-50"
                        }`}
                      >
                        <Clock size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Save Button */}
      {attendance.length > 0 && (
        <button
          onClick={saveAttendance}
          disabled={saving}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          <Save size={18} />
          {saving ? "Saving..." : "Save Attendance"}
        </button>
      )}
    </div>
  );
}
