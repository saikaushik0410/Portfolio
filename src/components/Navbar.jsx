import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, FileText } from "lucide-react";

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="bg-white/60 backdrop-blur-lg shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="bg-indigo-600 text-white font-bold rounded-full h-8 w-8 flex items-center justify-center">
            SK
          </div>
          <div>
            <h1 className="font-semibold text-slate-800 text-sm">
              Sai Kaushik Surampudi
            </h1>
            <p className="text-xs text-slate-500">AI/ML Portfolio</p>
          </div>
        </div>
        <div className="flex space-x-4 text-sm">
          <Link
            to="/"
            className={`flex items-center gap-1 px-3 py-1 rounded-md ${
              pathname === "/"
                ? "bg-indigo-100 text-indigo-700"
                : "text-slate-600 hover:text-indigo-600"
            }`}
          >
            <Home size={16} /> Home
          </Link>
          <Link
            to="/artifact"
            className={`flex items-center gap-1 px-3 py-1 rounded-md ${
              pathname === "/artifact"
                ? "bg-indigo-100 text-indigo-700"
                : "text-slate-600 hover:text-indigo-600"
            }`}
          >
            <FileText size={16} /> Artifact 1: AI/ML Timeline
          </Link>
        </div>
      </div>
    </nav>
  );
}
