
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import CandidateNavbar from "../components/CandidateNavbar";

function ApplyJob() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get(
          `/candidateProfile/getProfile/${user.userId}`
        );

        setProfile(response.data);
      } catch (err) {
        console.error("Profile error:", err);
        setError(
          err.response?.data?.message ||
          "Unable to load your profile. Please create your profile first."
        );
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

  const handleApply = async () => {
    try {
      setSubmitting(true);
      setError("");

      const response = await api.post(`/application/apply/${jobId}`);

      alert(response.data || "Application submitted successfully!");

      navigate("/candidate/applications");
    } catch (err) {
      console.error("Application error:", err);
      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to submit application. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">

      <CandidateNavbar />

      {loading ? (
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="text-[#7898C5]">Loading your profile...</p>
        </div>
      ) : (
        <main className="px-5 py-10">
          <div className="mx-auto max-w-2xl">

            <button
              onClick={() => navigate(`/candidate/job/${jobId}`)}
              className="mb-6 text-sm font-medium text-[#7898C5] hover:underline"
            >
              ← Back to Job Details
            </button>

            <div className="rounded-2xl bg-white p-8 shadow-sm">

              <h1 className="text-2xl font-bold text-[#46566e]">
                Review Your Application
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Please review your profile details before submitting your application.
              </p>

              {error && (
                <div className="mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-600">
                  {error}
                </div>
              )}

              {profile && (
                <div className="mt-7 space-y-5">

                  <div className="rounded-xl bg-slate-50 p-5">
                    <h2 className="mb-4 font-semibold text-[#46566e]">
                      Personal Information
                    </h2>

                    <p className="text-sm text-gray-500">Email</p>
                    <p className="mt-1 font-medium text-gray-800">
                      {profile.email || "Not available"}
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-5">
                    <h2 className="mb-4 font-semibold text-[#46566e]">
                      Professional Details
                    </h2>

                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-gray-500">Qualification</p>
                        <p className="mt-1 font-medium text-gray-800">
                          {profile.qualification || "Not provided"}
                        </p>
                      </div>

                      <div>
                        <p className="text-sm text-gray-500">Experience</p>
                        <p className="mt-1 font-medium text-gray-800">
                          {profile.experience || "Not provided"}
                        </p>
                      </div>

                      <div>
                        <p className="text-sm text-gray-500">Technical Skills</p>
                        <p className="mt-1 font-medium text-gray-800">
                          {profile.skills || "Not provided"}
                        </p>
                      </div>

                      <div>
                        <p className="text-sm text-gray-500">Resume</p>
                        <p className="mt-1 break-all font-medium text-[#7898C5]">
                          {profile.resumePath || "Not uploaded"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#e5dff0] bg-[#f8f5fc] p-4">
                    <p className="text-sm text-[#6f5c88]">
                      Please make sure your profile information is correct before applying.
                    </p>
                  </div>

                  <button
                    onClick={handleApply}
                    disabled={submitting}
                    className="w-full rounded-lg bg-[#7898C5] py-3 font-semibold text-white transition hover:bg-[#6686B5] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? "Submitting..." : "Confirm Application"}
                  </button>

                  <button
                    onClick={() => navigate(`/candidate/job/${jobId}`)}
                    className="w-full rounded-lg border border-gray-200 py-3 font-medium text-gray-600 hover:bg-gray-50"
                  >
                    Back to Job Details
                  </button>

                </div>
              )}

            </div>
          </div>
        </main>
      )}
    </div>
  );
}

export default ApplyJob;
