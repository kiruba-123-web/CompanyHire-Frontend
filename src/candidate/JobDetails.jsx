
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import jobService from "../services/jobService";
import CandidateNavbar from "../components/CandidateNavbar";

function JobDetails() {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const data = await jobService.getJobById(jobId);
        setJob(data);
      } catch (err) {
        console.error("Job details error:", err);
        setError("Unable to load job details.");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [jobId]);

  const formatSalary = (amount) =>
    amount != null
      ? `₹${Number(amount).toLocaleString("en-IN")}`
      : null;

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <CandidateNavbar />
        <div className="flex min-h-[60vh] items-center justify-center text-muted">
          Loading job details...
        </div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="min-h-screen bg-slate-50">
        <CandidateNavbar />
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
          <p className="text-red-600">
            {error || "Job not found."}
          </p>
          <button
            onClick={() => navigate("/candidate")}
            className="rounded-lg bg-brand px-5 py-2 text-white"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const isOpen = job.status === "OPEN";

  return (
    <div className="min-h-screen bg-slate-50">

      <CandidateNavbar />

      <main className="mx-auto max-w-5xl px-6 py-10">

        <section className="rounded-2xl bg-[#E8EFF8] p-8">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              isOpen
                ? "bg-[#E5F2ED] text-[#548C78]"
                : "bg-slate-200 text-slate-600"
            }`}
          >
            {job.status}
          </span>

          <h2 className="mt-5 text-3xl font-bold text-heading">
            {job.title}
          </h2>

          <p className="mt-3 text-muted">
            {job.location} · {job.employmentType}
          </p>

          <button
            disabled={!isOpen}
            onClick={() => navigate(`/candidate/apply/${job.jobId}`)}
            className="mt-6 rounded-lg bg-brand px-7 py-3 font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isOpen ? "Apply Now" : "Applications Closed"}
          </button>
        </section>

        <section className="mt-8 grid gap-5 sm:grid-cols-2">

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-muted">Experience Required</p>
            <h3 className="mt-2 font-semibold text-heading">
              {job.experienceRequired || "Not specified"}
            </h3>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-muted">Salary Range</p>
            <h3 className="mt-2 font-semibold text-heading">
              {formatSalary(job.salaryMin) || "Not specified"}
              {job.salaryMax != null &&
                ` - ${formatSalary(job.salaryMax)}`}
            </h3>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-muted">Available Openings</p>
            <h3 className="mt-2 font-semibold text-heading">
              {job.openings ?? "Not specified"}
            </h3>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-muted">
              Application Closing Date
            </p>
            <h3 className="mt-2 font-semibold text-heading">
              {job.closingDate || "Not specified"}
            </h3>
          </div>

        </section>

        <section className="mt-8 rounded-2xl bg-white p-8 shadow-sm">
          <h3 className="text-xl font-bold text-heading">
            Job Description
          </h3>
          <p className="mt-4 whitespace-pre-line leading-7 text-muted">
            {job.description || "No description provided."}
          </p>
        </section>

        <section className="mt-6 rounded-2xl bg-white p-8 shadow-sm">
          <h3 className="text-xl font-bold text-heading">
            Required Skills
          </h3>
          <p className="mt-4 whitespace-pre-line leading-7 text-muted">
            {job.skillsRequired || "Not specified"}
          </p>
        </section>

        <p className="mt-6 text-right text-sm text-muted">
          Posted on:{" "}
          {job.createdAt
            ? new Date(job.createdAt).toLocaleDateString("en-IN")
            : "Not available"}
        </p>

        <div className="mt-8">
          <button
            onClick={() => navigate("/candidate")}
            className="rounded-lg border border-brand px-6 py-3 font-semibold text-brand transition hover:bg-[#E8EFF8]"
          >
            ← Back to Dashboard
          </button>
        </div>

      </main>
    </div>
  );
}

export default JobDetails;
