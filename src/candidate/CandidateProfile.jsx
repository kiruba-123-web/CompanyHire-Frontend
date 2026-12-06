
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import CandidateNavbar from "../components/CandidateNavbar";

function CandidateProfile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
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
        setError("Unable to load candidate profile.");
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

  const handleViewResume = async () => {
    const newTab = window.open("", "_blank");

    try {
      const response = await api.get(
        `/candidateProfile/viewResume/${user.userId}`,
        { responseType: "blob" }
      );

      const fileURL = URL.createObjectURL(response.data);

      if (newTab) {
        newTab.location.href = fileURL;
      } else {
        window.open(fileURL, "_blank");
      }

      setTimeout(() => URL.revokeObjectURL(fileURL), 60000);
    } catch (err) {
      console.error("Resume viewing error:", err);

      if (newTab) newTab.close();

      alert("Unable to open resume.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <CandidateNavbar />

      {loading ? (
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="text-brand">Loading profile...</p>
        </div>
      ) : error || !profile ? (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-5">
          <p className="text-red-500">
            {error || "No profile found. Please create your profile."}
          </p>

          <button
            onClick={() => navigate("/candidate/create-profile")}
            className="rounded-lg bg-brand px-5 py-3 font-semibold text-white"
          >
            Create Profile
          </button>
        </div>
      ) : (
        <main className="px-5 py-10">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h1 className="text-2xl font-bold text-heading">
                    My Profile
                  </h1>

                  <p className="mt-2 text-sm text-muted">
                    View your candidate information.
                  </p>
                </div>

                <button
                  onClick={() => navigate("/candidate/edit-profile")}
                  className="rounded-lg bg-[#7898C5] px-5 py-2.5 font-semibold text-white hover:bg-[#6686B5]"
                >
                  Edit Profile
                </button>
              </div>

              <div className="mt-8 space-y-6">
                <div>
                  <p className="text-sm text-muted">Email</p>
                  <p className="mt-1 font-medium text-slate-700">
                    {profile.email || "Not available"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-muted">Qualification</p>
                  <p className="mt-1 font-medium text-slate-700">
                    {profile.qualification || "Not provided"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-muted">Experience</p>
                  <p className="mt-1 font-medium text-slate-700">
                    {profile.experience || "Not provided"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-muted">Technical Skills</p>
                  <p className="mt-1 font-medium text-slate-700">
                    {profile.skills || "Not provided"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-muted">Resume</p>

                  {profile.resumePath ? (
                    <button
                      onClick={handleViewResume}
                      className="mt-2 rounded-lg bg-[#83B9AD] px-4 py-2 font-semibold text-white hover:bg-[#70A99D]"
                    >
                      View Resume
                    </button>
                  ) : (
                    <p className="mt-1 font-medium text-slate-500">
                      Not uploaded
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}

export default CandidateProfile;
