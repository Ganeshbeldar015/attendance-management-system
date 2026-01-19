import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { FileDown, Search } from "lucide-react";
import { db } from "../../services/firebase";
import Loader from "../../components/common/Loader";
import AttendanceTable from "../../components/tables/AttendanceTable";

export default function Reports() {
  const [attendance, setAttendance] = useState([]);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // filters
  const [classId, setClassId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    fetchMetaData();
    fetchAttendance();
  }, []);

  // fetch classes & subjects
  const fetchMetaData = async () => {
    const classSnap = await getDocs(collection(db, "classes"));
    const subjectSnap = await getDocs(collection(db, "subjects"));

    setClasses(classSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    setSubjects(subjectSnap.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  // fetch attendance with filters
  const fetchAttendance = async () => {
    setLoading(true);

    let q = collection(db, "attendance");
    const conditions = [];

    if (classId) conditions.push(where("classId", "==", classId));
    if (subjectId) conditions.push(where("subjectId", "==", subjectId));
    if (date) conditions.push(where("date", "==", date));

    if (conditions.length > 0) {
      q = query(q, ...conditions);
    }

    const snap = await getDocs(q);

    setAttendance(
      snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }))
    );

    setLoading(false);
  };

  if (loading) {
    return <Loader text="Generating reports..." />;
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold text-gray-800">
        Attendance Reports
      </h1>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow grid grid-cols-1 md:grid-cols-4 gap-4">
        <select
          value={classId}
          onChange={(e) => setClassId(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm"
        >
          <option value="">All Classes</option>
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
          <option value="">All Subjects</option>
          {subjects.map((s) => (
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
          onClick={fetchAttendance}
          className="flex items-center justify-center gap-2 bg-emerald-600 text-white rounded-lg px-4 py-2 hover:bg-emerald-700"
        >
          <Search size={18} />
          Apply Filters
        </button>
      </div>

      {/* Export Buttons */}
      <div className="flex gap-3">
        <button
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <FileDown size={18} />
          Export PDF
        </button>

        <button
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          <FileDown size={18} />
          Export Excel
        </button>
      </div>

      {/* Attendance Table */}
      <AttendanceTable
        attendance={attendance}
        editable={false}
      />
    </div>
  );
}
