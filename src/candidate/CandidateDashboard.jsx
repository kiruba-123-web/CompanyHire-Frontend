
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import jobService from "../services/jobService";
import CandidateNavbar from "../components/CandidateNavbar";

function CandidateDashboard() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const data = await jobService.getOpenJobs();
      setJobs(data);
      setError("");
    } catch (err) {
      console.error("Job loading error:", err);
      setError("Unable to load jobs. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = jobs.filter((job) =>
    job.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50">

      <CandidateNavbar />

      {/* Welcome */}
      <section className="mx-auto max-w-7xl px-8 py-10">
        <div className="rounded-2xl bg-[#E8EFF8] p-10">
          <p className="mb-3 font-medium text-brand">
            YOUR CAREER STARTS HERE
          </p>

          <h2 className="text-3xl font-bold text-heading">
            Welcome to CompanyHire!
          </h2>

          <p className="mt-3 max-w-xl text-muted">
            Discover exciting career opportunities and take the next
            step in your professional journey.
          </p>

          <button
            onClick={() =>
              document.getElementById("jobs")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="mt-6 rounded-lg bg-brand px-6 py-3 font-medium text-white"
          >
            Explore Jobs
          </button>
        </div>
      </section>

      {/* About Company */}
      <section className="mx-auto max-w-7xl px-8 pb-10">
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="text-xl font-bold text-heading">
            About Our Company
          </h2>

          <p className="mt-3 leading-7 text-muted">
            Welcome to CompanyHire, where talent meets opportunity.
            We believe in building a workplace that encourages innovation,
            professional growth, collaboration, and excellence.
          </p>
        </div>
      </section>

      {/* Jobs */}
      <section id="jobs" className="mx-auto max-w-7xl px-8 pb-16">

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-heading">
              Explore Opportunities
            </h2>

            <p className="mt-2 text-muted">
              Find a role that matches your skills.
            </p>
          </div>

          <input
            type="text"
            placeholder="Search job title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-sm rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none focus:border-brand"
          />
        </div>

        {loading && (
          <p className="py-10 text-center text-muted">
            Loading available jobs...
          </p>
        )}

        {error && (
          <div className="rounded-xl bg-red-50 p-6 text-center text-red-600">
            {error}

            <button
              onClick={fetchJobs}
              className="ml-3 font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && filteredJobs.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <h3 className="text-lg font-semibold text-heading">
              {search ? "No matching jobs found" : "No open jobs available"}
            </h3>

            <p className="mt-2 text-sm text-muted">
              {search
                ? "Try searching with another job title."
                : "Please check again later for new opportunities."}
            </p>
          </div>
        )}

        {!loading && !error && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredJobs.map((job) => (
              <div
                key={job.jobId}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <span className="rounded-full bg-[#E5F2ED] px-3 py-1 text-xs font-medium text-[#548C78]">
                  Open
                </span>

                <h3 className="mt-4 text-xl font-bold text-heading">
                  {job.title}
                </h3>

                <p className="mt-3 text-sm text-muted">
                  {job.location}
                </p>

                <p className="mt-2 text-sm text-muted">
                  {job.employmentType}
                </p>

                <p className="mt-2 text-sm text-muted">
                  Experience: {job.experienceRequired || "Not specified"}
                </p>

                <button
                  className="mt-6 w-full rounded-lg bg-brand py-3 font-medium text-white hover:opacity-90"
                  onClick={() =>
                    navigate(`/candidate/job/${job.jobId}`)
                  }
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        )}

      </section>
    </div>
  );
}

export default CandidateDashboard;
