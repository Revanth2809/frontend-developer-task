import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Sidebar() {
  const { logout } = useContext(AuthContext);

  return (
    <aside className="w-64 bg-white shadow-xl p-6">
      <h2 className="text-2xl font-bold text-indigo-600 mb-10">
        TaskFlow
      </h2>

      <nav className="space-y-4">
        <p className="font-medium text-gray-700">
          📊 Dashboard
        </p>

        <button
          onClick={logout}
          className="mt-10 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg"
        >
          Logout
        </button>
      </nav>
    </aside>
  );
}
