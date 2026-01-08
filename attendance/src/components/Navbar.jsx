import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { Menu, LogOut, UserCircle } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";
import { auth } from "../../services/firebase";

export default function Navbar({ onMenuClick }) {
  const { user, role } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const getRoleColor = () => {
    switch (role) {
      case "admin":
        return "bg-red-600";
      case "teacher":
        return "bg-blue-600";
      case "student":
        return "bg-emerald-600";
      default:
        return "bg-gray-600";
    }
  };

  return (
    <nav className="w-full h-16 bg-white border-b flex items-center justify-between px-4 shadow-sm">
      {/* Left section */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 rounded-lg hover:bg-gray-100"
        >
          <Menu size={22} />
        </button>

        <h1 className="text-xl font-bold text-emerald-600">
          Attendance System
        </h1>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-4">
        {/* Role Badge */}
        <span
          className={`text-white text-xs px-3 py-1 rounded-full capitalize ${getRoleColor()}`}
        >
          {role}
        </span>

        {/* User Info */}
        <div className="flex items-center gap-2">
          <UserCircle size={26} className="text-gray-600" />
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-gray-800">
              {user?.displayName || "User"}
            </p>
            <p className="text-xs text-gray-500">{user?.email}</p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 rounded-lg hover:bg-red-50"
        >
          <LogOut size={18} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </nav>
  );
}
