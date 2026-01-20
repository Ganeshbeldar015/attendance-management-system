import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { Search, User } from "lucide-react";
import { db } from "../../services/firebase";
import Loader from "../../components/common/Loader";

export default function SearchStudent() {
  const [students, setStudents] = useState([]);
  const [queryText, setQueryText] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  // Fetch all students once (simple & fast for college-scale data)
  const fetchStudents = async () => {
    setLoading(true);
    const snap = await getDocs(collection(db, "students"));
    setStudents(
      snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }))
    );
    setLoading(false);
  };

  const handleSearch = () => {
    if (!queryText.trim()) {
      setResults([]);
      return;
    }

    const q = queryText.toLowerCase();

    const filtered = students.filter(
      (s) =>
        s.rollNo?.toLowerCase().includes(q) ||
        s.name?.toLowerCase().includes(q)
    );

    setResults(filtered);
  };

  if (loading) {
    return <Loader text="Loading students..." />;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold text-gray-800">
        Search Student
      </h1>

      {/* Search Box */}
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

      {/* Results */}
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
                  <td className="px-4 py-3 font-medium">{s.name}</td>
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

      {/* Info */}
      <div className="text-sm text-gray-500">
        🔍 Tip: Search works with **partial roll number or name**.
      </div>
    </div>
  );
}
