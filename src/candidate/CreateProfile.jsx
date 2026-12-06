
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function CreateProfile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [formData, setFormData] = useState({
    qualification: "",
    experience: "",
    skills: "",
  });

  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Resume validation
  const handleResumeChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    const extension = file.name.split(".").pop().toLowerCase();

    if (
      !allowedTypes.includes(file.type) ||
      !["pdf", "docx"].includes(extension)
    ) {
      setError("Please select a PDF or DOCX file only.");
      setResume(null);
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Resume size must be less than 5 MB.");
      setResume(null);
      e.target.value = "";
      return;
    }

    setError("");
    setResume(file);
  };

  // Submit profile and resume
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!user?.userId) {
      setError("Please login again.");
      return;
    }

    if (!resume) {
      setError("Please upload your resume.");
      return;
    }

    try {
      setLoading(true);

      // Create candidate profile
      await api.post(
        `/candidateProfile/${user.userId}`,
        {
          ...formData,
          resumePath: "",
        }
      );

      // Upload resume
      const uploadData = new FormData();
      uploadData.append("file", resume);

      await api.post(
        `/candidateProfile/uploadResume/${user.userId}`,
        uploadData
      );

      alert("Profile and resume created successfully!");
      navigate("/candidate");

    } catch (err) {
      console.error("Profile creation error:", err);

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to create profile. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="flex items-center justify-between border-b border-gray-100 bg-white px-6 py-4 shadow-sm">
        <h1 className="text-2xl font-bold text-heading">
          Company<span className="text-brand">Hire</span>
        </h1>

        <button
          onClick={handleLogout}
          className="rounded-lg bg-[#FCEEEE] px-4 py-2 text-sm font-medium text-red-500 hover:bg-[#F8DEDE]"
        >
          Logout
        </button>
      </nav>

      {/* Profile Form */}
      <main className="px-5 py-10">
        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-sm">

          <h1 className="text-3xl font-bold text-heading">
            Complete Your Profile
          </h1>

          <p className="mt-2 text-sm text-muted">
            Add your professional details before applying for jobs.
          </p>

          {error && (
            <div className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {String(error)}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">

            {/* Qualification */}
            <div>
              <label className="mb-2 block text-sm font-medium text-heading">
                Qualification
              </label>

              <input
                type="text"
                name="qualification"
                value={formData.qualification}
                onChange={handleChange}
                placeholder="Example: BCA"
                required
                className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-[#7898C5]"
              />
            </div>

            {/* Experience */}
            <div>
              <label className="mb-2 block text-sm font-medium text-heading">
                Experience
              </label>

              <select
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-[#7898C5]"
              >
                <option value="">Select Experience</option>
                <option value="Fresher">Fresher</option>
                <option value="0-1 Years">0-1 Years</option>
                <option value="1-2 Years">1-2 Years</option>
                <option value="2-3 Years">2-3 Years</option>
                <option value="3+ Years">3+ Years</option>
              </select>
            </div>

            {/* Skills */}
            <div>
              <label className="mb-2 block text-sm font-medium text-heading">
                Technical Skills
              </label>

              <textarea
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="Example: Java, Spring Boot, MySQL, React"
                rows="4"
                required
                className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-[#7898C5]"
              />
            </div>

            {/* Resume Upload */}
            <div>
              <label className="mb-2 block text-sm font-medium text-heading">
                Upload Resume
              </label>

              <input
                type="file"
                accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={handleResumeChange}
                required
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm"
              />

              <p className="mt-2 text-xs text-muted">
                PDF or DOCX format only. Maximum file size: 5 MB.
              </p>

              {resume && (
                <p className="mt-2 text-sm font-medium text-sage">
                  Selected: {resume.name}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#7898C5] py-3 font-semibold text-white transition hover:bg-[#6686B5] disabled:opacity-60"
            >
              {loading ? "Saving Profile..." : "Save Profile"}
            </button>

          </form>
        </div>
      </main>
    </div>
  );
}

export default CreateProfile;
