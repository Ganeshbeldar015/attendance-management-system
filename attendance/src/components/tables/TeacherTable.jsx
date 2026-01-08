import React from "react";
import { Eye, Edit, Trash2, CheckCircle, XCircle } from "lucide-react";

export default function TeacherTable({
  teachers = [],
  loading = false,
  onView,
  onEdit,
  onDelete,
  onApprove,
}) {
  if (loading) {
    return (
      <div className="text-center py-10 text-gray-500">
        Loading teachers...
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow">
      <table className="min-w-full text-sm text-left">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Department</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {teachers.length === 0 ? (
            <tr>
              <td
                colSpan="5"
                className="px-4 py-6 text-center text-gray-500"
              >
                No teachers found
              </td>
            </tr>
          ) : (
            teachers.map((teacher) => (
              <tr
                key={teacher.id}
                className="border-t hover:bg-gray-50"
              >
                <td className="px-4 py-3 font-medium">
                  {teacher.name}
                </td>
                <td className="px-4 py-3">
                  {teacher.email}
                </td>
                <td className="px-4 py-3">
                  {teacher.department}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium
                      ${
                        teacher.approved
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                  >
                    {teacher.approved ? "Approved" : "Pending"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => onView?.(teacher)}
                      className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                      title="View"
                    >
                      <Eye size={16} />
                    </button>

                    <button
                      onClick={() => onEdit?.(teacher)}
                      className="p-2 rounded-lg text-emerald-600 hover:bg-emerald-50"
                      title="Edit"
                    >
                      <Edit size={16} />
                    </button>

                    {!teacher.approved && (
                      <button
                        onClick={() => onApprove?.(teacher)}
                        className="p-2 rounded-lg text-emerald-600 hover:bg-emerald-50"
                        title="Approve"
                      >
                        <CheckCircle size={16} />
                      </button>
                    )}

                    <button
                      onClick={() => onDelete?.(teacher)}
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
