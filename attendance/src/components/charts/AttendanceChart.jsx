import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = {
  present: "#10b981", // emerald
  absent: "#ef4444",  // red
  late: "#f59e0b",    // yellow
};

export default function AttendanceChart({ data = [] }) {
  /*
    Expected data format:
    [
      { name: "Present", value: 120, key: "present" },
      { name: "Absent", value: 30, key: "absent" },
      { name: "Late", value: 10, key: "late" }
    ]
  */

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        No attendance data available
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">
        Attendance Overview
      </h3>

      <div className="w-full h-64">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[entry.key]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-4 mt-4 text-sm">
        {data.map((item) => (
          <div
            key={item.key}
            className="flex items-center gap-2"
          >
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: COLORS[item.key] }}
            />
            <span className="text-gray-700">
              {item.name}: {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
