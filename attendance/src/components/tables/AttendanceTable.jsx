import React from "react";
import { CheckCircle, XCircle, Clock, Edit2 } from "lucide-react";

export default function AttendanceTable({
  attendance = [],
  loading = false,
  editable = false,          // teacher same-day edit
  onStatusChange,            // (id, status)
  onEdit,                    // (attendance)
}) {
  if (loading) {
    return (
      <div className="text-center py-10 text-gray-500">
        Loading attendance...
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow">
      <table className="min-w-full text-sm text-left">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="px-4 py-3">Roll No</th>
            <th className="px-4 py-3">Student Name</th>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          {attendance.length === 0 ? (
            <tr>
              <td
                colSpan="5"
                className="px-4 py-6 text-center text-gray-500"
              >
                No attendance records found
              </td>
            </tr>
          ) : (
            attendance.map((record) => (
              <tr
                key={record.id}
                className="border-t hover:bg-gray-50"
              >
                <td className="px-4 py-3 font-medium">
                  {record.rollNo}
                </td>
                <td className="px-4 py-3">
                  {record.studentName}
                </td>
                <td className="px-4 py-3">
                  {record.date}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit
                      ${
                        record.status === "present"
                          ? "bg-emerald-100 text-emerald-700"
                          : record.status === "absent"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                  >
                    {record.status === "present" && <CheckCircle size={14} />}
                    {record.status === "absent" && <XCircle size={14} />}
                    {record.status === "late" && <Clock size={14} />}
                    {record.status.toUpperCase()}
                  </span>
                </td>

                <td className="px-4 py-3 text-center">
                  {editable ? (
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() =>
                          onStatusChange?.(record.id, "present")
                        }
                        className="p-2 rounded-lg text-emerald-600 hover:bg-emerald-50"
                        title="Mark Present"
                      >
                        <CheckCircle size={16} />
                      </button>

                      <button
                        onClick={() =>
                          onStatusChange?.(record.id, "absent")
                        }
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                        title="Mark Absent"
                      >
                        <XCircle size={16} />
                      </button>

                      <button
                        onClick={() =>
                          onStatusChange?.(record.id, "late")
                        }
                        className="p-2 rounded-lg text-yellow-600 hover:bg-yellow-50"
                        title="Mark Late"
                      >
                        <Clock size={16} />
                      </button>

                      <button
                        onClick={() => onEdit?.(record)}
                        className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                        title="Edit"
                      >
                        <Edit2 size={16} />
                      </button>
                    </div>
                  ) : (
                    <span className="text-gray-400 text-sm">
                      View only
                    </span>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
