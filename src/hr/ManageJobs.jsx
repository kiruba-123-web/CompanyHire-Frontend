
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const initialForm = {
  title: "",
  description: "",
  location: "",
  employmentType: "FULL_TIME",
  status: "OPEN",
  experienceRequired: "",
  salaryMin: "",
  salaryMax: "",
  skillsRequired: "",
  openings: 1,
  closingDate: "",
};

function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);

  const user = JSON.parse(localStorage.getItem("companyhire_user") || "null");

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/job/hr/${user.userId}`);
      setJobs(response.data);
      setError("");
    } catch (err) {
      console.error("Jobs Error:", err);
      setError(
        err.response?.data?.message || "Unable to load jobs."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.userId) {
      fetchJobs();
    } else {
      setError("HR user information not found. Please login again.");
      setLoading(false);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(initialForm);
    setShowForm(true);
  };

  const openEditForm = (job) => {
    setEditingId(job.jobId);

    setForm({
      title: job.title || "",
      description: job.description || "",
      location: job.location || "",
      employmentType: job.employmentType || "FULL_TIME",
      status: job.status || "OPEN",
      experienceRequired: job.experienceRequired || "",
      salaryMin: job.salaryMin ?? "",
      salaryMax: job.salaryMax ?? "",
      skillsRequired: job.skillsRequired || "",
      openings: job.openings ?? 1,
      closingDate: job.closingDate || "",
    });

    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const payload = {
        ...form,
        salaryMin: Number(form.salaryMin),
        salaryMax: Number(form.salaryMax),
        openings: Number(form.openings),
      };

      if (editingId) {
        await api.put(`/job/update/${editingId}`, payload);
        alert("Job updated successfully!");
      } else {
        await api.post("/job/addjobs", payload);
        alert("Job added successfully!");
      }

      setShowForm(false);
      setEditingId(null);
      setForm(initialForm);
      await fetchJobs();
    } catch (err) {
      console.error("Save Job Error:", err);
      alert(
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to save job."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (jobId) => {
    if (!window.confirm("Are you sure you want to delete this job?")) {
      return;
    }

    try {
      await api.delete(`/job/delete/${jobId}`);
      alert("Job deleted successfully!");
      await fetchJobs();
    } catch (err) {
      console.error("Delete Job Error:", err);
      alert(
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to delete job."
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Manage Jobs
            </h1>
            <p className="mt-2 text-slate-500">
              Create and manage your job vacancies.
            </p>
          </div>

          <Link
            to="/hr/dashboard"
            className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 font-medium text-slate-700 hover:bg-slate-100"
          >
            Back to Dashboard
          </Link>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="rounded-xl bg-white px-6 py-4 shadow-sm">
            <p className="text-sm text-slate-500">Total Jobs</p>
            <h2 className="mt-1 text-3xl font-bold text-[#7898C5]">
              {jobs.length}
            </h2>
          </div>

          <button
            onClick={openAddForm}
            className="rounded-lg bg-[#7898C5] px-6 py-3 font-semibold text-white hover:opacity-90"
          >
            + Add New Job
          </button>
        </div>

        {showForm && (
          <div className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-slate-800">
              {editingId ? "Edit Job" : "Add New Job"}
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium">Job Title</label>
                  <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border p-3"
                    placeholder="Java Developer"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">Location</label>
                  <input
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border p-3"
                    placeholder="Chennai"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">Employment Type</label>
                  <select
                    name="employmentType"
                    value={form.employmentType}
                    onChange={handleChange}
                    className="w-full rounded-lg border p-3"
                  >
                    <option value="FULL_TIME">Full Time</option>
                    <option value="PART_TIME">Part Time</option>
                    <option value="CONTRACT">Contract</option>
                    <option value="INTERNSHIP">Internship</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">Job Status</label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full rounded-lg border p-3"
                  >
                    <option value="OPEN">Open</option>
                    <option value="CLOSED">Closed</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">Experience Required</label>
                  <input
                    name="experienceRequired"
                    value={form.experienceRequired}
                    onChange={handleChange}
                    className="w-full rounded-lg border p-3"
                    placeholder="Fresher / 2 years"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">Number of Openings</label>
                  <input
                    type="number"
                    name="openings"
                    value={form.openings}
                    onChange={handleChange}
                    min="1"
                    required
                    className="w-full rounded-lg border p-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">Minimum Salary</label>
                  <input
                    type="number"
                    name="salaryMin"
                    value={form.salaryMin}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    required
                    className="w-full rounded-lg border p-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">Maximum Salary</label>
                  <input
                    type="number"
                    name="salaryMax"
                    value={form.salaryMax}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    required
                    className="w-full rounded-lg border p-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">Closing Date</label>
                  <input
                    type="date"
                    name="closingDate"
                    value={form.closingDate}
                    onChange={handleChange}
                    min={new Date().toLocaleDateString("en-CA")}
                    required
                    className="w-full rounded-lg border p-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">Required Skills</label>
                  <input
                    name="skillsRequired"
                    value={form.skillsRequired}
                    onChange={handleChange}
                    className="w-full rounded-lg border p-3"
                    placeholder="Java, Spring Boot, MySQL"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium">Job Description</label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full rounded-lg border p-3"
                    placeholder="Enter job responsibilities and requirements..."
                  />
                </div>

              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-[#7898C5] px-6 py-3 font-semibold text-white disabled:opacity-60"
                >
                  {saving ? "Saving..." : editingId ? "Update Job" : "Create Job"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-lg border px-6 py-3 font-medium text-slate-600"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="flex items-center justify-between border-b p-5">
            <h2 className="text-lg font-semibold text-slate-800">
              Your Job Listings
            </h2>

            <button
              onClick={fetchJobs}
              className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
            >
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="p-10 text-center text-slate-500">
              Loading jobs...
            </div>
          ) : error ? (
            <div className="p-10 text-center text-red-600">
              {error}
            </div>
          ) : jobs.length === 0 ? (
            <div className="p-10 text-center text-slate-500">
              No jobs found. Create your first job!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-5 py-4">Job ID</th>
                    <th className="px-5 py-4">Title</th>
                    <th className="px-5 py-4">Location</th>
                    <th className="px-5 py-4">Employment</th>
                    <th className="px-5 py-4">Openings</th>
                    <th className="px-5 py-4">Closing Date</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {jobs.map((job) => (
                    <tr key={job.jobId} className="hover:bg-slate-50">
                      <td className="px-5 py-4">#{job.jobId}</td>
                      <td className="px-5 py-4 font-semibold text-slate-800">
                        {job.title}
                      </td>
                      <td className="px-5 py-4">{job.location}</td>
                      <td className="px-5 py-4">{job.employmentType}</td>
                      <td className="px-5 py-4">{job.openings}</td>
                      <td className="px-5 py-4">{job.closingDate}</td>
                      <td className="px-5 py-4">
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          job.status === "OPEN"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}>
                          {job.status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => openEditForm(job)}
                            className="rounded-lg bg-blue-50 px-3 py-2 text-blue-700 hover:bg-blue-100"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(job.jobId)}
                            className="rounded-lg bg-red-50 px-3 py-2 text-red-600 hover:bg-red-100"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default ManageJobs;
