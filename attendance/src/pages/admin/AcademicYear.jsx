import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { Plus, Trash2, CheckCircle } from "lucide-react";
import { db } from "../../services/firebase";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import Loader from "../../components/common/Loader";

export default function AcademicYear() {
  const [academicYears, setAcademicYears] = useState([]);
  const [year, setYear] = useState("");
  const [semester, setSemester] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleteItem, setDeleteItem] = useState(null);

  const academicYearRef = collection(db, "academicYears");

  // Fetch academic years
  const fetchAcademicYears = async () => {
    setLoading(true);
    const snapshot = await getDocs(academicYearRef);
    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setAcademicYears(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchAcademicYears();
  }, []);

  // Add academic year
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!year || !semester) return;

    await addDoc(academicYearRef, {
      year,
      semester,
      active: false,
      createdAt: serverTimestamp(),
    });

    setYear("");
    setSemester("");
    fetchAcademicYears();
  };

  // Activate academic year (only one active)
  const handleActivate = async (id) => {
    const updates = academicYears.map((item) =>
      updateDoc(doc(db, "academicYears", item.id), {
        active: item.id === id,
      })
    );
    await Promise.all(updates);
    fetchAcademicYears();
  };

  // Delete academic year
  const handleDelete = async () => {
    if (!deleteItem) return;
    await deleteDoc(doc(db, "academicYears", deleteItem.id));
    setDeleteItem(null);
    fetchAcademicYears();
  };

  if (loading) {
    return <Loader text="Loading academic years..." />;
  }

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-xl font-semibold text-gray-800 mb-4">
        Academic Year Management
      </h1>

      {/* Add Academic Year */}
      <form
        onSubmit={handleAdd}
        className="bg-white p-4 rounded-xl shadow mb-6 grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <input
          type="text"
          placeholder="Academic Year (e.g. 2025-2026)"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm"
        />

        <input
          type="text"
          placeholder="Semester (e.g. Sem 1)"
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm"
        />

        <button
          type="submit"
          className="flex items-center justify-center gap-2 bg-emerald-600 text-white rounded-lg px-4 py-2 hover:bg-emerald-700"
        >
          <Plus size={18} />
          Add
        </button>
      </form>

      {/* List */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-3 text-left">Year</th>
              <th className="px-4 py-3 text-left">Semester</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {academicYears.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  className="px-4 py-6 text-center text-gray-500"
                >
                  No academic years found
                </td>
              </tr>
            ) : (
              academicYears.map((item) => (
                <tr key={item.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{item.year}</td>
                  <td className="px-4 py-3">{item.semester}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        item.active
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {item.active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-center gap-2">
                      {!item.active && (
                        <button
                          onClick={() => handleActivate(item.id)}
                          className="p-2 rounded-lg text-emerald-600 hover:bg-emerald-50"
                          title="Activate"
                        >
                          <CheckCircle size={18} />
                        </button>
                      )}

                      <button
                        onClick={() => setDeleteItem(item)}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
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
        title="Delete Academic Year"
        message="Are you sure you want to delete this academic year?"
        confirmText="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteItem(null)}
      />
    </div>
  );
}
