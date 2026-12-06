
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import CandidateNavbar from "../components/CandidateNavbar";

function MyApplications() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [historyData, setHistoryData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await api.get("/application/candidate");
        const applicationList = response.data;

        setApplications(applicationList);

        // Fetch status history for every application
        const historyResults = await Promise.all(
          applicationList.map(async (application) => {
            try {
              const historyResponse = await api.get(
                `/applicationHistory/${application.applicationId}`
              );

              return {
                applicationId: application.applicationId,
                history: historyResponse.data,
                error: false,
              };
            } catch (err) {
              console.error(
                `History error for application ${application.applicationId}:`,
                err
              );

              return {
                applicationId: application.applicationId,
                history: [],
                error: true,
              };
            }
          })
        );

        const historyMap = {};

        historyResults.forEach((result) => {
          historyMap[result.applicationId] = {
            history: result.history,
            error: result.error,
          };
        });

        setHistoryData(historyMap);
      } catch (err) {
        console.error("Applications error:", err);
        setError("Unable to load your applications.");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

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
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-blue-100 text-blue-700";
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "APPLIED":
        return "Application Submitted";
      case "UNDER_REVIEW":
        return "HR Started Reviewing";
      case "SHORTLISTED":
        return "Shortlisted";
      case "SELECTED":
        return "Selected";
      case "REJECTED":
        return "Rejected";
      case "OVERDUE":
        return "HR Decision Overdue";
      default:
        return status?.replaceAll("_", " ") || "Status Updated";
    }
  };

  const formatDate = (date) => {
    if (!date) return "Date not available";

    return new Date(date).toLocaleString();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <CandidateNavbar />

      <main className="px-5 py-10">
        <div className="mx-auto max-w-5xl">

          <button
            onClick={() => navigate("/candidate")}
            className="mb-5 flex items-center gap-2 font-medium text-[#7898C5] hover:text-[#6686B5]"
          >
            ← Back to Dashboard
          </button>

          <h1 className="text-3xl font-bold text-heading">
            My Applications
          </h1>

          <p className="mt-2 text-sm text-muted">
            Track the status of your job applications.
          </p>

          {loading ? (
            <p className="mt-8 text-center text-brand">
              Loading applications...
            </p>
          ) : (
            <>
              {error && (
                <div className="mt-6 rounded-lg bg-red-50 p-4 text-red-600">
                  {error}
                </div>
              )}

              {!error && applications.length === 0 && (
                <div className="mt-8 rounded-2xl bg-white p-10 text-center shadow-sm">
                  <h2 className="text-xl font-semibold text-heading">
                    No Applications Yet
                  </h2>

                  <p className="mt-2 text-sm text-muted">
                    You haven't applied for any jobs yet.
                  </p>

                  <button
                    onClick={() => navigate("/candidate")}
                    className="mt-5 rounded-lg bg-[#7898C5] px-6 py-3 font-semibold text-white hover:bg-[#6686B5]"
                  >
                    Explore Jobs
                  </button>
                </div>
              )}

              <div className="mt-8 space-y-5">
                {applications.map((application) => {
                  const historyInfo =
                    historyData[application.applicationId];

                  const history = historyInfo?.history || [];

                  return (
                    <div
                      key={application.applicationId}
                      className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
                    >
                      {/* Application Details */}
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                          <h2 className="text-xl font-bold text-heading">
                            {application.jobTitle || "Job Application"}
                          </h2>

                          <p className="mt-2 text-sm text-muted">
                            Applied on:{" "}
                            {application.appliedAt
                              ? new Date(
                                  application.appliedAt
                                ).toLocaleDateString()
                              : "Not available"}
                          </p>
                        </div>

                        <span
                          className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${getStatusStyle(
                            application.status
                          )}`}
                        >
                          {application.status}
                        </span>
                      </div>

                      {/* Decision Deadline */}
                      <div className="mt-5 border-t border-gray-100 pt-4">
                        <p className="text-sm text-muted">
                          Decision Deadline
                        </p>

                        <p className="mt-1 font-medium text-slate-700">
                          {application.decisionDeadline
                            ? new Date(
                                application.decisionDeadline
                              ).toLocaleString()
                            : "Not available"}
                        </p>
                      </div>

                      {/* Status Timeline */}
                      <div className="mt-6 border-t border-gray-100 pt-5">
                        <h3 className="mb-5 text-lg font-semibold text-heading">
                          Application Status Timeline
                        </h3>

                        {!historyInfo ? (
                          <p className="text-sm text-muted">
                            Loading status history...
                          </p>
                        ) : historyInfo.error ? (
                          <p className="text-sm text-red-500">
                            Unable to load status history.
                          </p>
                        ) : history.length === 0 ? (
                          <p className="text-sm text-muted">
                            No status history available yet.
                          </p>
                        ) : (
                          <div className="ml-2">
                            {history.map((item, index) => (
                              <div
                                key={item.historyId}
                                className="relative flex gap-4 pb-6 last:pb-0"
                              >
                                {/* Timeline Line */}
                                {index !== history.length - 1 && (
                                  <div className="absolute left-[9px] top-5 h-full w-0.5 bg-[#DCE5F0]" />
                                )}

                                {/* Timeline Dot */}
                                <div className="relative z-10 mt-1 h-5 w-5 shrink-0 rounded-full border-4 border-[#7898C5] bg-white" />

                                {/* Timeline Content */}
                                <div className="min-w-0 flex-1">
                                  <span
                                    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                                      item.newStatus
                                    )}`}
                                  >
                                    {item.newStatus}
                                  </span>

                                  <p className="mt-2 font-semibold text-heading">
                                    {getStatusLabel(item.newStatus)}
                                  </p>

                                  <p className="mt-1 text-sm text-muted">
                                    {formatDate(item.changedAt)}
                                  </p>

                                  <p className="mt-1 text-xs text-slate-400">
                                    Updated by:{" "}
                                    {item.changedByName || "System"}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default MyApplications;
