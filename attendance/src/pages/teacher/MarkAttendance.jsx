import { useContext, useEffect, useState } from "react";
import { CheckCircle, XCircle, Clock, Save } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";
import Loader from "../../components/Loader";

import {
  checkAttendanceExists,
  markAttendance,
} from "../../services/attendanceService";

import {
  getStudentsByClass,
  getTeacherAssignments,
} from "../../services/teacherService";

export default function MarkAttendance() {
  const { user } = useContext(AuthContext);
  const today = new Date().toISOString().split("T")[0];

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [assignments, setAssignments] = useState([]);
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);

  const [classId, setClassId] = useState("");
  const [subjectId, setSubjectId] = useState("");

  useEffect(() => {
    loadAssignments();
  }, []);

  /* ---------------- LOAD TEACHER ASSIGNMENTS ---------------- */

  const loadAssignments = async () => {
    setLoading(true);
    const data = await getTeacherAssignments(user.uid);
    setAssignments(data);
    setLoading(false);
  };

  /* ---------------- LOAD STUDENTS ---------------- */

  const loadStudents = async () => {
    if (!classId || !subjectId) return;

    setLoading(true);

    const exists = await checkAttendanceExists({
      classId,
      subjectId,
      date: today,
    });

    if (exists) {
      alert("Attendance already marked for today.");
      setLoading(false);
      return;
    }

    const data = await getStudentsByClass(classId);
    setStudents(data);

    setAttendance(
      data.map((s) => ({
        studentId: s.id,
        studentName: s.name,
        rollNo: s.rollNo,
        status: "present",
      }))
    );

    setLoading(false);
  };

  /* ---------------- UPDATE STATUS ---------------- */

  const updateStatus = (studentId, status) => {
    setAttendance((prev) =>
      prev.map((a) =>
        a.studentId === studentId ? { ...a, status } : a
      )
    );
  };

  /* ---------------- SAVE ATTENDANCE ---------------- */

  const handleSave = async () => {
    if (!attendance.length) return;

    setSaving(true);

    await markAttendance({
      records: attendance,
      classId,
      subjectId,
      teacherId: user.uid,
      date: today,
    });

    setSaving(false);
    alert("Attendance marked successfully!");
    setAttendance([]);
    setStudents([]);
  };

  if (loading) {
    return <Loader text="Loading attendance..." />;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold text-gray-800">
        Mark Attendance
      </h1>

      {/* FILTERS */}
      <div className="bg-white p-4 rounded-xl shadow grid grid-cols-1 md:grid-cols-3 gap-4">
        <select
          value={classId}
          onChange={(e) => setClassId(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm"
        >
          <option value="">Select Class</option>
          {assignments.map((a) => (
            <option key={a.id} value={a.classId}>
              {a.className}
            </option>
          ))}
        </select>

        <select
          value={subjectId}
          onChange={(e) => setSubjectId(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm"
        >
          <option value="">Select Subject</option>
          {assignments
            .filter((a) => a.classId === classId)
            .map((a) => (
              <option key={a.id} value={a.subjectId}>
                {a.subjectName}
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

      {/* ATTENDANCE TABLE */}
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
                      <StatusButton
                        active={a.status === "present"}
                        color="emerald"
                        onClick={() =>
                          updateStatus(a.studentId, "present")
                        }
                      >
                        <CheckCircle size={16} />
                      </StatusButton>

                      <StatusButton
                        active={a.status === "absent"}
                        color="red"
                        onClick={() =>
                          updateStatus(a.studentId, "absent")
                        }
                      >
                        <XCircle size={16} />
                      </StatusButton>

                      <StatusButton
                        active={a.status === "late"}
                        color="yellow"
                        onClick={() =>
                          updateStatus(a.studentId, "late")
                        }
                      >
                        <Clock size={16} />
                      </StatusButton>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* SAVE */}
      {attendance.length > 0 && (
        <button
          onClick={handleSave}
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

/* ---------------- STATUS BUTTON ---------------- */

function StatusButton({ active, color, onClick, children }) {
  const colors = {
    emerald: "text-emerald-600 hover:bg-emerald-50",
    red: "text-red-600 hover:bg-red-50",
    yellow: "text-yellow-600 hover:bg-yellow-50",
  };

  return (
    <button
      onClick={onClick}
      className={`p-2 rounded-lg ${
        active
          ? `bg-${color}-600 text-white`
          : colors[color]
      }`}
    >
      {children}
    </button>
  );
}
