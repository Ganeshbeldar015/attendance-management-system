import { useEffect, useState } from "react";
import { Search, User } from "lucide-react";

import Loader from "../../components/Loader";
import { searchStudents } from "../../services/teacherService";

export default function SearchStudent() {
  const [queryText, setQueryText] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);

  /* ---------------- HANDLE SEARCH ---------------- */

  const handleSearch = async () => {
    if (!queryText.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    const data = await searchStudents(queryText);
    setResults(data);
    setLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold text-gray-800">
        Search Student
      </h1>

      {/* SEARCH BAR */}
      <div className="bg-white p-4 rounded-xl shadow flex gap-3">
        <input
          type="text"
          placeholder="Search by roll number or name"
          value={queryText}
          onChange={(e) => setQueryText(e.target.value)}
          className="flex-1 border rounded-lg px-3 py-2 text-sm"
        />
        <button
          onClick={handleSearch}
          className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700"
        >
          <Search size={18} />
          Search
        </button>
      </div>

      {/* LOADER */}
      {loading && <Loader text="Searching students..." />}

      {/* RESULTS */}
      {!loading && (
        <div className="bg-white rounded-xl shadow overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-3 text-left">Roll No</th>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">Class</th>
                <th className="px-4 py-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {results.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="px-4 py-6 text-center text-gray-500"
                  >
                    No students found
                  </td>
                </tr>
              ) : (
                results.map((s) => (
                  <tr key={s.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-3">{s.rollNo}</td>
                    <td className="px-4 py-3 font-medium flex items-center gap-2">
                      <User size={16} className="text-gray-400" />
                      {s.name}
                    </td>
                    <td className="px-4 py-3">{s.email}</td>
                    <td className="px-4 py-3">{s.className || "-"}</td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium
                          ${
                            s.active
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-red-100 text-red-700"
                          }`}
                      >
                        {s.active ? "Active" : "Blocked"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* INFO */}
      <p className="text-sm text-gray-500">
        🔍 Tip: You can search using **partial roll number or student name**
      </p>
    </div>
  );
}
