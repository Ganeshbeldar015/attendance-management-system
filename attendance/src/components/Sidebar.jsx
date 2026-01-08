import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserCog,
  BookOpen,
  CalendarCheck,
  FileText,
  Bell,
  LogOut,
} from "lucide-react";
import { AuthContext } from "../../context/AuthContext";

export default function Sidebar({ isOpen }) {
  const { role } = useContext(AuthContext);

  const baseClass =
    "flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition";

  const activeClass =
    "bg-emerald-600 text-white";

  const inactiveClass =
    "text-gray-700 hover:bg-gray-100";

  return (
    <aside
      className={`h-screen w-64 bg-white border-r fixed top-0 left-0 z-40 transform
      ${isOpen ? "translate-x-0" : "-translate-x-full"} 
      md:translate-x-0 transition-transform duration-200`}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-center border-b">
        <h2 className="text-xl font-bold text-emerald-600">
          AMS Panel
        </h2>
      </div>

      {/* Menu */}
      <nav className="p-4 space-y-1">

        {/* ================= ADMIN MENU ================= */}
        {role === "admin" && (
          <>
            <NavLink
              to="/admin/dashboard"
              className={({ isActive }) =>
                `${baseClass} ${isActive ? activeClass : inactiveClass}`
              }
            >
              <LayoutDashboard size={18} />
              Dashboard
            </NavLink>

            <NavLink
              to="/admin/students"
              className={({ isActive }) =>
                `${baseClass} ${isActive ? activeClass : inactiveClass}`
              }
            >
              <Users size={18} />
              Students
            </NavLink>

            <NavLink
              to="/admin/teachers"
              className={({ isActive }) =>
                `${baseClass} ${isActive ? activeClass : inactiveClass}`
              }
            >
              <UserCog size={18} />
              Teachers
            </NavLink>

            <NavLink
              to="/admin/classes"
              className={({ isActive }) =>
                `${baseClass} ${isActive ? activeClass : inactiveClass}`
              }
            >
              <BookOpen size={18} />
              Classes
            </NavLink>

            <NavLink
              to="/admin/reports"
              className={({ isActive }) =>
                `${baseClass} ${isActive ? activeClass : inactiveClass}`
              }
            >
              <FileText size={18} />
              Reports
            </NavLink>
          </>
        )}

        {/* ================= TEACHER MENU ================= */}
        {role === "teacher" && (
          <>
            <NavLink
              to="/teacher/dashboard"
              className={({ isActive }) =>
                `${baseClass} ${isActive ? activeClass : inactiveClass}`
              }
            >
              <LayoutDashboard size={18} />
              Dashboard
            </NavLink>

            <NavLink
              to="/teacher/attendance"
              className={({ isActive }) =>
                `${baseClass} ${isActive ? activeClass : inactiveClass}`
              }
            >
              <CalendarCheck size={18} />
              Mark Attendance
            </NavLink>

            <NavLink
              to="/teacher/reports"
              className={({ isActive }) =>
                `${baseClass} ${isActive ? activeClass : inactiveClass}`
              }
            >
              <FileText size={18} />
              Reports
            </NavLink>
          </>
        )}

        {/* ================= STUDENT MENU ================= */}
        {role === "student" && (
          <>
            <NavLink
              to="/student/dashboard"
              className={({ isActive }) =>
                `${baseClass} ${isActive ? activeClass : inactiveClass}`
              }
            >
              <LayoutDashboard size={18} />
              Dashboard
            </NavLink>

            <NavLink
              to="/student/attendance"
              className={({ isActive }) =>
                `${baseClass} ${isActive ? activeClass : inactiveClass}`
              }
            >
              <CalendarCheck size={18} />
              Attendance
            </NavLink>

            <NavLink
              to="/student/notifications"
              className={({ isActive }) =>
                `${baseClass} ${isActive ? activeClass : inactiveClass}`
              }
            >
              <Bell size={18} />
              Notifications
            </NavLink>
          </>
        )}
      </nav>
    </aside>
  );
}
