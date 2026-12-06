
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import CandidateNavbar from "../components/CandidateNavbar";

function EditProfile() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    qualification: "",
    experience: "",
    skills: "",
  });

  const [resumePath, setResumePath] = useState("");
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get(
          `/candidateProfile/getProfile/${user.userId}`
        );

        const profile = response.data;

        setFormData({
          qualification: profile.qualification || "",
          experience: profile.experience || "",
          skills: profile.skills || "",
        });

        setResumePath(profile.resumePath || "");
      } catch (err) {
        console.error("Fetch profile error:", err);
        setError("Unable to load your profile.");
      } finally {
        setLoading(false);
      }
    };

    if (user?.userId) {
      fetchProfile();
    } else {
      setError("Please log in again.");
      setLoading(false);
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleResumeChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const extension = file.name.split(".").pop().toLowerCase();

    if (!["pdf", "docx"].includes(extension)) {
      setError("Only PDF and DOCX files are allowed.");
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setSaving(true);

      await api.put(
        `/candidateProfile/updateProfile/${user.userId}`,
        formData
      );

      if (resume) {
        const uploadData = new FormData();
        uploadData.append("file", resume);

        await api.post(
          `/candidateProfile/uploadResume/${user.userId}`,
          uploadData
        );
      }

      alert("Profile and resume updated successfully!");
      navigate("/candidate/profile");
    } catch (err) {
      console.error("Update profile error:", err);

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to update profile or upload resume."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <CandidateNavbar />

      {loading ? (
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="text-brand">Loading profile...</p>
        </div>
      ) : (
        <main className="px-5 py-10">
          <div className="mx-auto max-w-2xl">

            {/* Back to Dashboard */}
            <button
              onClick={() => navigate("/candidate")}
              className="mb-5 flex items-center gap-2 font-medium text-[#7898C5] hover:text-[#6686B5]"
            >
              ← Back to Dashboard
            </button>

            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <h1 className="text-3xl font-bold text-heading">
                Edit Profile
              </h1>

              <p className="mt-2 text-sm text-muted">
                Update your professional information.
              </p>

              {error && (
                <div className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {String(error)}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div>
                  <label className="mb-2 block text-sm font-medium text-heading">
                    Qualification
                  </label>

                  <input
                    type="text"
                    name="qualification"
                    value={formData.qualification}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-[#7898C5]"
                  />
                </div>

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

                <div>
                  <label className="mb-2 block text-sm font-medium text-heading">
                    Technical Skills
                  </label>

                  <textarea
                    name="skills"
                    value={formData.skills}
                    onChange={handleChange}
                    rows="4"
                    required
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 outline-none focus:border-[#7898C5]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-heading">
                    Current Resume
                  </label>

                  <p className="mb-4 break-all rounded-lg bg-slate-50 p-3 text-sm text-muted">
                    {resumePath
                      ? resumePath.split(/[\\/]/).pop()
                      : "No resume uploaded"}
                  </p>

                  <label className="mb-2 block text-sm font-medium text-heading">
                    Upload New Resume
                  </label>

                  <input
                    type="file"
                    accept=".pdf,.docx"
                    onChange={handleResumeChange}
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

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => navigate("/candidate/profile")}
                    className="w-1/2 rounded-lg border border-gray-300 py-3 font-semibold text-gray-600 hover:bg-gray-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="w-1/2 rounded-lg bg-[#7898C5] py-3 font-semibold text-white transition hover:bg-[#6686B5] disabled:opacity-60"
                  >
                    {saving ? "Updating..." : "Update Profile"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}

export default EditProfile;
