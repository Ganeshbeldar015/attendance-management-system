import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { Plus, Trash2, Eye } from "lucide-react";
import { db } from "../../services/firebase";
import Loader from "../../components/common/Loader";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import StudentTable from "../../components/tables/StudentTable";

export default function ManageStudents() {
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteItem, setDeleteItem] = useState(null);

  // form state
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [email, setEmail] = useState("");
  const [classId, setClassId] = useState("");

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);

    const studentSnap = await getDocs(collection(db, "students"));
    const classSnap = await getDocs(collection(db, "classes"));

    setStudents(
      studentSnap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }))
    );

    setClasses(
      classSnap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }))
    );

    setLoading(false);
  };

  // Add student
  const handleAddStudent = async (e) => {
    e.preventDefault();
    if (!name || !rollNo || !email || !classId) return;

    await addDoc(collection(db, "students"), {
      name,
      rollNo,
      email,
      classId,
      active: true,
      createdAt: serverTimestamp(),
    });

    setName("");
    setRollNo("");
    setEmail("");
    setClassId("");
    fetchAllData();
  };

  // Delete student
  const handleDeleteStudent = async () => {
    if (!deleteItem) return;
    await deleteDoc(doc(db, "students", deleteItem.id));
    setDeleteItem(null);
    fetchAllData();
  };

  if (loading) {
    return <Loader text="Loading students..." />;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold text-gray-800">
        Manage Students
      </h1>

      {/* Add Student Form */}
      <form
        onSubmit={handleAddStudent}
        className="bg-white p-4 rounded-xl shadow grid grid-cols-1 md:grid-cols-5 gap-4"
      >
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm"
        />

        <input
          type="text"
          placeholder="Roll No"
          value={rollNo}
          onChange={(e) => setRollNo(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm"
        />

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

        <button
          type="submit"
          className="flex items-center justify-center gap-2 bg-emerald-600 text-white rounded-lg px-4 py-2 hover:bg-emerald-700"
        >
          <Plus size={18} />
          Add
        </button>
      </form>

      {/* Student Table */}
      <StudentTable
        students={students.map((s) => ({
          ...s,
          className:
            classes.find((c) => c.id === s.classId)?.name || "-",
        }))}
        onDelete={(s) => setDeleteItem(s)}
        onView={(s) => console.log("View student", s)}
      />

      {/* Confirm Delete */}
      <ConfirmDialog
        open={!!deleteItem}
        title="Delete Student"
        message="Are you sure you want to delete this student?"
        confirmText="Delete"
        onConfirm={handleDeleteStudent}
        onCancel={() => setDeleteItem(null)}
      />
    </div>
  );
}
