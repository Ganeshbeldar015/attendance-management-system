import { Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";

export default function Unauthorized() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-4">
      <ShieldAlert size={64} className="text-red-500 mb-4" />

      <h1 className="text-2xl font-bold text-gray-800">
        Unauthorized Access
      </h1>

      <p className="text-gray-600 mt-2 max-w-md">
        You do not have permission to access this page.
        Please login with the correct account.
      </p>

      <Link
        to="/login"
        className="mt-6 bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700"
      >
        Go to Login
      </Link>
    </div>
  );
}
