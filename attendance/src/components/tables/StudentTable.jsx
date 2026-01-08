import React from "react";
import { Eye, Edit, Trash2 } from "lucide-react";

export default function StudentTable({
  students = [],
  loading = false,
  onView,
  onEdit,
  onDelete,
}) {
  if (loading) {
    return (
      <div className="text-center py-10 text-gray-500">
        Loading students...
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow">
      <table className="min-w-full text-sm text-left">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="px-4 py-3">Roll No</th>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Class</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td
                colSpan="6"
                className="px-4 py-6 text-center text-gray-500"
              >
                No students found
              </td>
            </tr>
          ) : (
            students.map((student) => (
              <tr
                key={student.id}
                className="border-t hover:bg-gray-50"
              >
                <td className="px-4 py-3 font-medium">
                  {student.rollNo}
                </td>
                <td className="px-4 py-3">
                  {student.name}
                </td>
                <td className="px-4 py-3">
                  {student.email}
                </td>
                <td className="px-4 py-3">
                  {student.className}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium
                      ${
                        student.active
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-red-100 text-red-700"
                      }`}
                  >
                    {student.active ? "Active" : "Blocked"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => onView?.(student)}
                      className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                      title="View"
                    >
                      <Eye size={16} />
                    </button>

                    <button
                      onClick={() => onEdit?.(student)}
                      className="p-2 rounded-lg text-emerald-600 hover:bg-emerald-50"
                      title="Edit"
                    >
                      <Edit size={16} />
                    </button>

                    <button
                      onClick={() => onDelete?.(student)}
                      className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
