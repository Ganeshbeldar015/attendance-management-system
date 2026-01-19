import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { UserPlus, Trash2 } from "lucide-react";
import { db } from "../../services/firebase";
import Loader from "../../components/common/Loader";
import ConfirmDialog from "../../components/common/ConfirmDialog";

export default function AssignTeacher() {
  const [teachers, setTeachers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [assignments, setAssignments] = useState([]);

  const [teacherId, setTeacherId] = useState("");
  const [classId, setClassId] = useState("");
  const [subjectId, setSubjectId] = useState("");

  const [loading, setLoading] = useState(true);
  const [deleteItem, setDeleteItem] = useState(null);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);

    const teacherSnap = await getDocs(collection(db, "teachers"));
    const classSnap = await getDocs(collection(db, "classes"));
    const subjectSnap = await getDocs(collection(db, "subjects"));
    const assignSnap = await getDocs(collection(db, "teacherAssignments"));

    setTeachers(teacherSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    setClasses(classSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    setSubjects(subjectSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    setAssignments(assignSnap.docs.map(d => ({ id: d.id, ...d.data() })));

    setLoading(false);
  };

  const handleAssign = async (e) => {
    e.preventDefault();
    if (!teacherId || !classId || !subjectId) return;

    await addDoc(collection(db, "teacherAssignments"), {
      teacherId,
      classId,
      subjectId,
    });

    setTeacherId("");
    setClassId("");
    setSubjectId("");
    fetchAllData();
  };

  const handleDelete = async () => {
    if (!deleteItem) return;
    await deleteDoc(doc(db, "teacherAssignments", deleteItem.id));
    setDeleteItem(null);
    fetchAllData();
  };

  if (loading) {
    return <Loader text="Loading assignments..." />;
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold text-gray-800">
        Assign Teacher to Subject
      </h1>

      {/* Assign Form */}
      <form
        onSubmit={handleAssign}
        className="bg-white p-4 rounded-xl shadow grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <select
          value={teacherId}
          onChange={(e) => setTeacherId(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm"
        >
          <option value="">Select Teacher</option>
          {teachers.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>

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
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="flex items-center justify-center gap-2 bg-emerald-600 text-white rounded-lg px-4 py-2 hover:bg-emerald-700"
        >
          <UserPlus size={18} />
          Assign
        </button>
      </form>

      {/* Assignment List */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-3 text-left">Teacher</th>
              <th className="px-4 py-3 text-left">Class</th>
              <th className="px-4 py-3 text-left">Subject</th>
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {assignments.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-4 py-6 text-center text-gray-500">
                  No assignments found
                </td>
              </tr>
            ) : (
              assignments.map((a) => (
                <tr key={a.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3">
                    {teachers.find(t => t.id === a.teacherId)?.name}
                  </td>
                  <td className="px-4 py-3">
                    {classes.find(c => c.id === a.classId)?.name}
                  </td>
                  <td className="px-4 py-3">
                    {subjects.find(s => s.id === a.subjectId)?.name}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => setDeleteItem(a)}
                      className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Delete Confirm */}
      <ConfirmDialog
        open={!!deleteItem}
        title="Remove Assignment"
        message="Are you sure you want to remove this assignment?"
        confirmText="Remove"
        onConfirm={handleDelete}
        onCancel={() => setDeleteItem(null)}
      />
    </div>
  );
}
