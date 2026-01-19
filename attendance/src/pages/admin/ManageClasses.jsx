import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { Plus, Trash2 } from "lucide-react";
import { db } from "../../services/firebase";
import Loader from "../../components/common/Loader";
import ConfirmDialog from "../../components/common/ConfirmDialog";

export default function ManageClasses() {
  const [classes, setClasses] = useState([]);
  const [className, setClassName] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleteItem, setDeleteItem] = useState(null);

  const classesRef = collection(db, "classes");

  useEffect(() => {
    fetchClasses();
  }, []);

  // Fetch classes
  const fetchClasses = async () => {
    setLoading(true);
    const snapshot = await getDocs(classesRef);
    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setClasses(data);
    setLoading(false);
  };

  // Add class
  const handleAddClass = async (e) => {
    e.preventDefault();
    if (!className.trim()) return;

    await addDoc(classesRef, {
      name: className,
      createdAt: serverTimestamp(),
    });

    setClassName("");
    fetchClasses();
  };

  // Delete class
  const handleDeleteClass = async () => {
    if (!deleteItem) return;

    await deleteDoc(doc(db, "classes", deleteItem.id));
    setDeleteItem(null);
    fetchClasses();
  };

  if (loading) {
    return <Loader text="Loading classes..." />;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Page Title */}
      <h1 className="text-xl font-semibold text-gray-800">
        Manage Classes
      </h1>

      {/* Add Class Form */}
      <form
        onSubmit={handleAddClass}
        className="bg-white p-4 rounded-xl shadow flex flex-col sm:flex-row gap-4"
      >
        <input
          type="text"
          placeholder="Class name (e.g. FY AI-DS)"
          value={className}
          onChange={(e) => setClassName(e.target.value)}
          className="flex-1 border rounded-lg px-3 py-2 text-sm"
        />

        <button
          type="submit"
          className="flex items-center justify-center gap-2 bg-emerald-600 text-white rounded-lg px-4 py-2 hover:bg-emerald-700"
        >
          <Plus size={18} />
          Add Class
        </button>
      </form>

      {/* Class List */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-3 text-left">Class Name</th>
              <th className="px-4 py-3 text-left">Created</th>
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {classes.length === 0 ? (
              <tr>
                <td
                  colSpan="3"
                  className="px-4 py-6 text-center text-gray-500"
                >
                  No classes found
                </td>
              </tr>
            ) : (
              classes.map((cls) => (
                <tr
                  key={cls.id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="px-4 py-3 font-medium">
                    {cls.name}
                  </td>
                  <td className="px-4 py-3 text-gray-500">
                    {cls.createdAt?.toDate
                      ? cls.createdAt.toDate().toLocaleDateString()
                      : "-"}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => setDeleteItem(cls)}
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
        title="Delete Class"
        message="Are you sure you want to delete this class? This action cannot be undone."
        confirmText="Delete"
        onConfirm={handleDeleteClass}
        onCancel={() => setDeleteItem(null)}
      />
    </div>
  );
}
