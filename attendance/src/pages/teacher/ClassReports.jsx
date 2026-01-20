import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { FileDown } from "lucide-react";
import { db } from "../../services/firebase";
import Loader from "../../components/common/Loader";
import AttendanceTable from "../../components/tables/AttendanceTable";

export default function ClassReport() {
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  const [classId, setClassId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [date, setDate] = useState("");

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

  const fetchReport = async () => {
    setLoading(true);

    let q = collection(db, "attendance");
    const filters = [];

    if (classId) filters.push(where("classId", "==", classId));
    if (subjectId) filters.push(where("subjectId", "==", subjectId));
    if (date) filters.push(where("date", "==", date));

    if (filters.length > 0) {
      q = query(q, ...filters);
    }

    const snap = await getDocs(q);
    setAttendance(
      snap.docs.map(d => ({ id: d.id, ...d.data() }))
    );

    setLoading(false);
  };

  if (loading) {
    return <Loader text="Loading class report..." />;
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold text-gray-800">
        Class Attendance Report
      </h1>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow grid grid-cols-1 md:grid-cols-4 gap-4">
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

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm"
        />

        <button
          onClick={fetchReport}
          className="bg-emerald-600 text-white rounded-lg px-4 py-2 hover:bg-emerald-700"
        >
          Generate Report
        </button>
      </div>

      {/* Export buttons */}
      <div className="flex gap-3">
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          <FileDown size={18} />
          Export PDF
        </button>

        <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
          <FileDown size={18} />
          Export Excel
        </button>
      </div>

      {/* Attendance Table */}
      <AttendanceTable attendance={attendance} editable={false} />
    </div>
  );
}
