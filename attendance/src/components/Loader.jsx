import React from "react";

export default function Loader({ text = "Loading..." }) {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center bg-white">
      
      {/* Spinner */}
      <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin" />

      {/* Text */}
      <p className="mt-4 text-sm text-gray-600 font-medium">
        {text}
      </p>
    </div>
  );
}
