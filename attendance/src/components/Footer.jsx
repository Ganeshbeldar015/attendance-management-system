import React from "react";
import { Heart } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-white border-t mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between text-sm text-gray-600">
        
        {/* Left */}
        <p>
          © {year}{" "}
          <span className="font-semibold text-emerald-600">
            Attendance Management System
          </span>
          . All rights reserved.
        </p>

        {/* Right */}
        <p className="flex items-center gap-1 mt-2 sm:mt-0">
          Made with <Heart size={16} className="text-red-500" /> by
          <span className="ml-1 font-medium text-gray-800">
            Your College Team
          </span>
        </p>
      </div>
    </footer>
  );
}
