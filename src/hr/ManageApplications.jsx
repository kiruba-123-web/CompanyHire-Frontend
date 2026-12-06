
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function ManageApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/application/hr/all");
      setApplications(response.data || []);
    } catch (err) {
      console.error("Error fetching applications:", err);
      setError("Unable to load applications.");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-IN");
  };

  const totalApplications = applications.length;

  const pendingApplications = applications.filter(
    (app) =>
      app.status === "APPLIED" ||
      app.status === "UNDER_REVIEW"
  ).length;

  const overdueApplications = applications.filter(
    (app) => app.status === "OVERDUE"
  ).length;

  const getStatusStyle = (status) => {
    switch (status) {
      case "SELECTED":
        return "bg-green-100 text-green-700";
      case "REJECTED":
        return "bg-red-100 text-red-700";
      case "OVERDUE":
        return "bg-orange-100 text-orange-700";
      case "SHORTLISTED":
        return "bg-purple-100 text-purple-700";
      case "UNDER_REVIEW":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-600">Loading applications...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8">
          <Link
            to="/hr/dashboard"
            className="text-blue-600 hover:underline"
          >
            ← Back to Dashboard
          </Link>

          <h1 className="mt-4 text-3xl font-bold text-slate-800">
            Manage Applications
          </h1>

          <p className="mt-2 text-slate-500">
            View and manage candidate applications.
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
            <button
              onClick={fetchApplications}
              className="ml-3 font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        {/* Summary Cards */}
        <div className="mb-8 grid gap-5 sm:grid-cols-3">

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">
              Total Applications
            </p>
            <h2 className="mt-2 text-3xl font-bold text-blue-600">
              {totalApplications}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">
              Pending Applications
            </p>
            <h2 className="mt-2 text-3xl font-bold text-amber-600">
              {pendingApplications}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">
              Overdue Applications
            </p>
            <h2 className="mt-2 text-3xl font-bold text-red-600">
              {overdueApplications}
            </h2>
          </div>

        </div>

        {/* Applications Table */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

          <div className="border-b border-slate-100 p-6">
            <h2 className="text-xl font-bold text-slate-800">
              All Applications
            </h2>
          </div>

          {applications.length === 0 ? (
            <div className="p-8 text-center text-slate-500">
              No applications found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left">

                <thead className="bg-slate-50 text-sm text-slate-600">
                  <tr>
                    <th className="px-5 py-4">Application ID</th>
                    <th className="px-5 py-4">Candidate</th>
                    <th className="px-5 py-4">Email</th>
                    <th className="px-5 py-4">Job Title</th>
                    <th className="px-5 py-4">Applied Date</th>
                    <th className="px-5 py-4">Deadline</th>
                    <th className="px-5 py-4">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">

                  {applications.map((app) => (
                    <tr
                      key={app.applicationId}
                      className="hover:bg-slate-50"
                    >

                      <td className="px-5 py-4">
                        <Link
                          to={`/hr/applications/${app.applicationId}`}
                          className="font-semibold text-blue-600 hover:underline"
                        >
                          #{app.applicationId} - View Details
                        </Link>
                      </td>

                      <td className="px-5 py-4 font-medium text-slate-800">
                        {app.candidateName}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {app.candidateEmail}
                      </td>

                      <td className="px-5 py-4 text-slate-700">
                        {app.jobTitle}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {formatDate(app.appliedAt)}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {formatDate(app.decisionDeadline)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(app.status)}`}
                        >
                          {app.status?.replace("_", " ")}
                        </span>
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

export default ManageApplications;
