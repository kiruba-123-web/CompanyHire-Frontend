
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function HRDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const menuItems = [
    {
      title: "Manage Applications",
      description: "View and review candidate applications.",
      icon: "📋",
      path: "/hr/applications",
    },
    {
      title: "Manage Jobs",
      description: "Create, update and manage job vacancies.",
      icon: "💼",
      path: "/hr/jobs",
    },
    {
      title: "Notifications",
      description: "Check overdue application notifications.",
      icon: "🔔",
      path: "/hr/notifications",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white shadow-sm px-8 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-[#7898C5]">
          CompanyHire
        </h1>

        <div className="flex items-center gap-5">
          <span className="text-gray-600">
            HR: {user?.email}
          </span>

          <button
            onClick={logout}
            className="bg-red-50 text-red-500 px-5 py-2 rounded-lg hover:bg-red-100"
          >
            Logout
          </button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold text-slate-700">
          HR Dashboard
        </h2>

        <p className="text-gray-500 mt-2">
          Manage job applications and recruitment activities.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {menuItems.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-7 hover:shadow-md transition"
            >
              <div className="text-4xl">{item.icon}</div>

              <h3 className="text-xl font-semibold text-slate-700 mt-5">
                {item.title}
              </h3>

              <p className="text-gray-500 mt-2 min-h-12">
                {item.description}
              </p>

              <button
                onClick={() => navigate(item.path)}
                className="mt-5 bg-[#7898C5] text-white px-5 py-2.5 rounded-lg hover:bg-[#6686B5]"
              >
                Open
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
