
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function CandidateNavbar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const linkStyle = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-[#7898C5] text-white"
        : "text-[#46566E] hover:bg-[#EEF2F8]"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">

        <button
          onClick={() => navigate("/candidate")}
          className="text-2xl font-bold text-[#7898C5]"
        >
          CompanyHire
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <NavLink to="/candidate" end className={linkStyle}>
            Home
          </NavLink>

          <NavLink to="/candidate/applications" className={linkStyle}>
            My Applications
          </NavLink>

          <NavLink to="/candidate/profile" className={linkStyle}>
            My Profile
          </NavLink>

          <button
            onClick={handleLogout}
            className="rounded-lg bg-[#FCEEEE] px-4 py-2 text-sm font-medium text-red-500 transition hover:bg-[#F8DEDE]"
          >
            Logout
          </button>
        </div>

      </div>
    </nav>
  );
}

export default CandidateNavbar;
