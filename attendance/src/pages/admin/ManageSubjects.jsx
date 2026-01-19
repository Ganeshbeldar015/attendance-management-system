import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { Plus, Trash2 } from "lucide-react";
import { db } from "../../services/firebase";
import Loader from "../../components/common/Loader";
import ConfirmDialog from "../../components/common/ConfirmDialog";

export default function ManageSubjects() {
  const [subjects, setSubjects] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteItem, setDeleteItem] = useState(null);

  // form state
  const [subjectName, setSubjectName] = useState("");
  const [classId, setClassId] = useState("");

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);

    const subjectSnap = await getDocs(collection(db, "subjects"));
    const classSnap = await getDocs(collection(db, "classes"));

    setSubjects(
      subjectSnap.docs.map((d) => ({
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

  // Add subject
  const handleAddSubject = async (e) => {
    e.preventDefault();
    if (!subjectName || !classId) return;

    await addDoc(collection(db, "subjects"), {
      name: subjectName,
      classId,
      createdAt: serverTimestamp(),
    });

    setSubjectName("");
    setClassId("");
    fetchAllData();
  };

  // Delete subject
  const handleDeleteSubject = async () => {
    if (!deleteItem) return;
    await deleteDoc(doc(db, "subjects", deleteItem.id));
    setDeleteItem(null);
    fetchAllData();
  };

  if (loading) {
    return <Loader text="Loading subjects..." />;
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold text-gray-800">
        Manage Subjects
      </h1>

      {/* Add Subject Form */}
      <form
        onSubmit={handleAddSubject}
        className="bg-white p-4 rounded-xl shadow grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <input
          type="text"
          placeholder="Subject name"
          value={subjectName}
          onChange={(e) => setSubjectName(e.target.value)}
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
          className="md:col-span-2 flex items-center justify-center gap-2 bg-emerald-600 text-white rounded-lg px-4 py-2 hover:bg-emerald-700"
        >
          <Plus size={18} />
          Add Subject
        </button>
      </form>

      {/* Subject List */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-3 text-left">Subject</th>
              <th className="px-4 py-3 text-left">Class</th>
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {subjects.length === 0 ? (
              <tr>
                <td
                  colSpan="3"
                  className="px-4 py-6 text-center text-gray-500"
                >
                  No subjects found
                </td>
              </tr>
            ) : (
              subjects.map((sub) => (
                <tr
                  key={sub.id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="px-4 py-3 font-medium">
                    {sub.name}
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {classes.find((c) => c.id === sub.classId)?.name || "-"}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => setDeleteItem(sub)}
                      className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                      title="Delete"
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

      {/* Confirm Delete */}
      <ConfirmDialog
        open={!!deleteItem}
        title="Delete Subject"
        message="Are you sure you want to delete this subject?"
        confirmText="Delete"
        onConfirm={handleDeleteSubject}
        onCancel={() => setDeleteItem(null)}
      />
    </div>
  );
}
