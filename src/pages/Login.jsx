
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import authService from "../services/authService";
import { Link } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await authService.loginUser(email, password);

      login(data);

      if (data.role === "CANDIDATE") {
  try {
    await api.get(`/candidateProfile/getProfile/${data.userId}`);
    navigate("/candidate");
  } catch (err) {
    if (err.response?.status === 404) {
      navigate("/candidate/create-profile");
    } else {
      setError("Unable to check your candidate profile.");
    }
  }
} else if (data.role === "HR") {
    navigate("/hr/dashboard");
}
  
 else if (data.role === "ADMIN") {
        navigate("/admin");
      } else {
        setError("Invalid user role.");
      }
    } catch (err) {
  console.error("Login Error:", err);
  console.error("Backend Response:", err.response?.data);

  setError(
    err.response?.data?.message ||
    err.message ||
    "Login failed"
  );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-heading text-center">
          CompanyHire
        </h1>

        <p className="mt-2 text-center text-muted">
          Sign in to your account
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-heading">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-brand"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-heading">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full rounded-lg border border-slate-200 px-4 py-3 pr-20 outline-none focus:border-brand"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-sm text-brand"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-brand py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Login"}
          </button>

          <p className="mt-6 text-center text-sm text-gray-500">
  Don't have an account?{" "}
  <Link
    to="/register"
    className="font-semibold text-[#7898C5] hover:underline"
  >
    Create Account
  </Link>
</p>

        </form>
      </div>
    </div>
  );
}

export default Login;
