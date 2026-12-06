
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";

function ApplicationDetails() {
  const { applicationId } = useParams();

  const [application, setApplication] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);
  const [newStatus, setNewStatus] = useState("");

  const statusOptions = {
    APPLIED: ["UNDER_REVIEW", "OVERDUE"],
    UNDER_REVIEW: ["SHORTLISTED", "REJECTED", "OVERDUE"],
    SHORTLISTED: ["SELECTED", "REJECTED"],
    OVERDUE: ["UNDER_REVIEW"],
    SELECTED: [],
    REJECTED: [],
  };

  const fetchDetails = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/application/hr/all");

      const selectedApplication = response.data.find(
        (app) => String(app.applicationId) === String(applicationId)
      );

      if (!selectedApplication) {
        setError("Application not found.");
        return;
      }

      setApplication(selectedApplication);

      const historyResponse = await api.get(
        `/applicationHistory/${applicationId}`
      );

      setHistory(historyResponse.data || []);
    } catch (err) {
      console.error("Application Details Error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to load application details."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [applicationId]);

  // View or download candidate resume
  

const handleViewResume = async () => {
  try {
    if (!application?.candidateId || !application?.resumePath) {
      alert("Resume not found.");
      return;
    }

    const response = await api.get(
      `/candidateProfile/viewResume/${application.candidateId}`,
      {
        responseType: "blob",
      }
    );

    const fileName = application.resumePath
      .replace(/\\/g, "/")
      .split("/")
      .pop();

    const blob = new Blob([response.data], {
      type: response.headers["content-type"] ||
        "application/octet-stream",
    });

    const fileURL = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = fileURL;
    link.download = fileName;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      window.URL.revokeObjectURL(fileURL);
    }, 1000);

  } catch (error) {
    console.error("Resume Download Error:", error);
    alert("Resume download failed.");
  }
};


  const handleStatusUpdate = async () => {
    if (!newStatus) {
      alert("Please select a status.");
      return;
    }

    try {
      setUpdating(true);

      await api.put(
        `/application/updateStatus/${applicationId}`,
        null,
        {
          params: { newStatus },
        }
      );

      alert("Application status updated successfully!");

      setNewStatus("");
      await fetchDetails();
    } catch (err) {
      console.error("Status Update Error:", err);
      alert(
        err.response?.data?.message ||
          "Unable to update application status."
      );
    } finally {
      setUpdating(false);
    }
  };

  const formatDate = (date) => {
    return date ? new Date(date).toLocaleString() : "N/A";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-10 text-center text-slate-500">
        Loading application details...
      </div>
    );
  }

  if (error || !application) {
    return (
      <div className="min-h-screen bg-slate-50 p-10 text-center">
        <p className="mb-5 text-red-600">
          {error || "Application not found."}
        </p>

        <Link
          to="/hr/applications"
          className="rounded-lg bg-[#7898C5] px-5 py-3 text-white"
        >
          Back to Applications
        </Link>
      </div>
    );
  }

  const availableStatuses = statusOptions[application.status] || [];

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Application Details
            </h1>

            <p className="mt-2 text-slate-500">
              Application #{application.applicationId}
            </p>
          </div>

          <Link
            to="/hr/applications"
            className="rounded-lg border bg-white px-5 py-2.5 font-medium text-slate-700 hover:bg-slate-100"
          >
            Back to Applications
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          {/* Candidate Information */}
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-bold text-slate-800">
              Candidate Information
            </h2>

            <div className="space-y-4">

              <div>
                <p className="text-sm text-slate-500">Candidate Name</p>
                <p className="font-semibold text-slate-800">
                  {application.candidateName || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Email</p>
                <p className="font-semibold text-slate-800">
                  {application.candidateEmail || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Candidate ID</p>
                <p className="font-semibold text-slate-800">
                  {application.candidateId || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Qualification</p>
                <p className="font-semibold text-slate-800">
                  {application.qualification || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Experience</p>
                <p className="font-semibold text-slate-800">
                  {application.experience || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Skills</p>
                <p className="font-semibold text-slate-800">
                  {application.skills || "N/A"}
                </p>
              </div>

              {/* Candidate Resume */}
              <div className="border-t border-slate-100 pt-4">
                <p className="mb-2 text-sm text-slate-500">
                  Candidate Resume
                </p>

                {application.resumePath ? (
                  <button
                    onClick={handleViewResume}
                    className="rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700"
                  >
                    View / Download Resume
                  </button>
                ) : (
                  <p className="text-sm text-red-500">
                    Resume not uploaded
                  </p>
                )}

                <p className="mt-2 text-xs text-slate-400">
                  Supported formats: PDF, DOC, DOCX
                </p>
              </div>

            </div>
          </div>

          {/* Job Information */}
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-bold text-slate-800">
              Job Information
            </h2>

            <div className="space-y-4">

              <div>
                <p className="text-sm text-slate-500">Job Title</p>
                <p className="font-semibold text-slate-800">
                  {application.jobTitle || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Location</p>
                <p className="font-semibold text-slate-800">
                  {application.jobLocation || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Minimum Salary</p>
                <p className="font-semibold text-slate-800">
                  {application.salaryMin ?? "N/A"}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Maximum Salary</p>
                <p className="font-semibold text-slate-800">
                  {application.salaryMax ?? "N/A"}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Applied Date</p>
                <p className="font-semibold text-slate-800">
                  {formatDate(application.appliedAt)}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Decision Deadline</p>
                <p className="font-semibold text-slate-800">
                  {formatDate(application.decisionDeadline)}
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Application Status */}
        <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-bold text-slate-800">
            Application Status
          </h2>

          <p className="mb-5">
            Current Status:{" "}
            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              {application.status}
            </span>
          </p>

          {availableStatuses.length > 0 ? (
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="rounded-lg border p-3"
              >
                <option value="">Select new status</option>

                {availableStatuses.map((status) => (
                  <option key={status} value={status}>
                    {status.replaceAll("_", " ")}
                  </option>
                ))}
              </select>

              <button
                onClick={handleStatusUpdate}
                disabled={updating || !newStatus}
                className="rounded-lg bg-[#7898C5] px-6 py-3 font-semibold text-white disabled:opacity-50"
              >
                {updating ? "Updating..." : "Update Status"}
              </button>
            </div>
          ) : (
            <p className="text-sm text-slate-500">
              No further status changes are available.
            </p>
          )}
        </div>

        {/* Application History */}
        <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-bold text-slate-800">
            Application History
          </h2>

          {history.length === 0 ? (
            <p className="text-slate-500">
              No status history found.
            </p>
          ) : (
            <div className="space-y-5">
              {history.map((item) => (
                <div
                  key={item.historyId}
                  className="border-l-4 border-[#7898C5] pl-5"
                >
                  <p className="font-semibold text-slate-800">
                    {item.oldStatus || "NEW"} → {item.newStatus}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    Changed by: {item.changedByName || "System"}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {formatDate(item.changedAt)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default ApplicationDetails;
