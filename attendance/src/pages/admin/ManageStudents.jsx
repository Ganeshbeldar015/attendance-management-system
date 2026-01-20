import { useEffect, useState } from "react";
import { UserPlus, Trash2, Ban, CheckCircle } from "lucide-react";
import {
  getStudents,
  addStudent,
  deleteStudent,
} from "../../services/adminService";
import Loader from "../../components/common/Loader";
import ConfirmDialog from "../../components/common/ConfirmDialog";

export default function ManageStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    rollNo: "",
    classId: "",
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    const data = await getStudents();
    setStudents(data);
    setLoading(false);
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    await addStudent(form);
    setForm({ name: "", email: "", rollNo: "", classId: "" });
    fetchStudents();
  };

  const handleDelete = async () => {
    await deleteStudent(selectedId);
    setShowConfirm(false);
    fetchStudents();
  };

  if (loading) {
    return <Loader text="Loading students..." />;
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <h1 className="text-xl font-semibold text-gray-800">
        Manage Students
      </h1>

      {/* ADD STUDENT */}
      <form
        onSubmit={handleAddStudent}
        className="bg-white p-4 rounded-xl shadow grid grid-cols-1 md:grid-cols-5 gap-4"
      >
        <input
          required
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border px-3 py-2 rounded-lg text-sm"
        />
        <input
          required
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="border px-3 py-2 rounded-lg text-sm"
        />
        <input
          required
          placeholder="Roll No"
          value={form.rollNo}
          onChange={(e) => setForm({ ...form, rollNo: e.target.value })}
          className="border px-3 py-2 rounded-lg text-sm"
        />
        <input
          required
          placeholder="Class ID"
          value={form.classId}
          onChange={(e) => setForm({ ...form, classId: e.target.value })}
          className="border px-3 py-2 rounded-lg text-sm"
        />
        <button
          type="submit"
          className="flex items-center justify-center gap-2 bg-emerald-600 text-white rounded-lg px-4 py-2 hover:bg-emerald-700"
        >
          <UserPlus size={18} />
          Add
        </button>
      </form>

      {/* STUDENT TABLE */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-3 text-left">Roll No</th>
              <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Class</th>
              <th className="px-4 py-3 text-center">Status</th>
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-4 py-6 text-center text-gray-500">
                  No students found
                </td>
              </tr>
            ) : (
              students.map((s) => (
                <tr key={s.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3">{s.rollNo}</td>
                  <td className="px-4 py-3 font-medium">{s.name}</td>
                  <td className="px-4 py-3">{s.email}</td>
                  <td className="px-4 py-3">{s.classId}</td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        s.active
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {s.active ? "Active" : "Blocked"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => {
                        setSelectedId(s.id);
                        setShowConfirm(true);
                      }}
                      className="text-red-600 hover:bg-red-50 p-2 rounded-lg"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* CONFIRM DELETE */}
      <ConfirmDialog
        open={showConfirm}
        title="Delete Student"
        message="Are you sure you want to delete this student?"
        onCancel={() => setShowConfirm(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
