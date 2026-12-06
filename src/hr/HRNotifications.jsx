
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function HRNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("companyhire_user") || "{}"
  );

  const userId = user.userId;

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      setError("");

      if (!userId) {
        setError("HR user information not found. Please log in again.");
        return;
      }

      const response = await api.get(
        `/notification/all/${userId}`
      );

      setNotifications(response.data || []);
    } catch (err) {
      console.error("Notification Error:", err);
      setError("Unable to load notifications.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  // Mark notification as read
  const handleMarkAsRead = async (notificationId) => {
    try {
      setUpdatingId(notificationId);

      await api.put(`/notification/read/${notificationId}`);

      setNotifications((previous) =>
        previous.map((notification) =>
          notification.notificationId === notificationId
            ? { ...notification, read: true }
            : notification
        )
      );
    } catch (err) {
      console.error("Mark as Read Error:", err);
      alert("Unable to mark notification as read.");
    } finally {
      setUpdatingId(null);
    }
  };

  // Mark as read and open application details
  const handleViewApplication = async (notification) => {
    try {
      setUpdatingId(notification.notificationId);

      if (!notification.read) {
        await api.put(
          `/notification/read/${notification.notificationId}`
        );

        setNotifications((previous) =>
          previous.map((item) =>
            item.notificationId === notification.notificationId
              ? { ...item, read: true }
              : item
          )
        );
      }

      navigate(`/hr/applications/${notification.applicationId}`);
    } catch (err) {
      console.error("View Application Error:", err);
      alert("Unable to update notification status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const filteredNotifications = notifications.filter(
    (notification) => {
      if (filter === "UNREAD") return !notification.read;
      if (filter === "READ") return notification.read;
      return true;
    }
  );

  const formatDate = (date) => {
    return date
      ? new Date(date).toLocaleString()
      : "N/A";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-10 text-center text-slate-500">
        Loading notifications...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              HR Notifications
            </h1>

            <p className="mt-2 text-slate-500">
              Stay updated about candidate applications.
            </p>
          </div>

          <Link
            to="/hr/dashboard"
            className="rounded-lg border bg-white px-5 py-2.5 font-medium text-slate-700 hover:bg-slate-100"
          >
            Back to Dashboard
          </Link>
        </div>

        {/* Summary */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">
              Total Notifications
            </p>
            <h2 className="mt-2 text-3xl font-bold text-slate-800">
              {notifications.length}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">
              Unread Notifications
            </p>
            <h2 className="mt-2 text-3xl font-bold text-orange-500">
              {unreadCount}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">
              Read Notifications
            </p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {notifications.length - unreadCount}
            </h2>
          </div>

        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-3">
          {["ALL", "UNREAD", "READ"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-lg px-5 py-2.5 font-semibold transition ${
                filter === item
                  ? "bg-[#7898C5] text-white"
                  : "border bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              {item === "ALL"
                ? "All"
                : item === "UNREAD"
                ? "Unread"
                : "Read"}
            </button>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div className="mb-5 rounded-lg bg-red-50 p-4 text-red-600">
            {error}
          </div>
        )}

        {/* Notifications */}
        <div className="space-y-4">

          {filteredNotifications.length === 0 ? (
            <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
              <div className="mb-3 text-4xl">🔔</div>

              <h3 className="text-lg font-semibold text-slate-800">
                No notifications found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                You don't have any notifications in this category.
              </p>
            </div>
          ) : (
            filteredNotifications.map((notification) => (
              <div
                key={notification.notificationId}
                className={`rounded-2xl border p-5 shadow-sm ${
                  notification.read
                    ? "border-slate-100 bg-white"
                    : "border-orange-200 bg-orange-50/50"
                }`}
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row">

                  <div className="flex gap-4">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-100 text-2xl">
                      {notification.notificationType === "OVERDUE"
                        ? "⚠️"
                        : "🔔"}
                    </div>

                    <div>
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-slate-800">
                          {notification.notificationType || "Notification"}
                        </h3>

                        {!notification.read && (
                          <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                            Unread
                          </span>
                        )}

                        {notification.read && (
                          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                            Read
                          </span>
                        )}
                      </div>

                      <p className="text-slate-700">
                        {notification.message}
                      </p>

                      {notification.jobTitle && (
                        <p className="mt-2 text-sm text-slate-500">
                          Job: {notification.jobTitle}
                        </p>
                      )}

                      <p className="mt-2 text-xs text-slate-400">
                        {formatDate(notification.createdAt)}
                      </p>

                      {notification.applicationId && (
                        <button
                          onClick={() =>
                            handleViewApplication(notification)
                          }
                          disabled={
                            updatingId === notification.notificationId
                          }
                          className="mt-3 inline-block text-sm font-semibold text-blue-600 hover:underline disabled:opacity-50"
                        >
                          {updatingId === notification.notificationId
                            ? "Opening..."
                            : "View Application →"}
                        </button>
                      )}
                    </div>
                  </div>

                  {!notification.read && (
                    <div className="shrink-0">
                      <button
                        onClick={() =>
                          handleMarkAsRead(notification.notificationId)
                        }
                        disabled={
                          updatingId === notification.notificationId
                        }
                        className="rounded-lg bg-[#7898C5] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                      >
                        {updatingId === notification.notificationId
                          ? "Updating..."
                          : "Mark as Read"}
                      </button>
                    </div>
                  )}

                </div>
              </div>
            ))
          )}

        </div>

        {/* Refresh */}
        <div className="mt-6 text-center">
          <button
            onClick={fetchNotifications}
            className="rounded-lg border bg-white px-6 py-2.5 font-semibold text-slate-600 hover:bg-slate-100"
          >
            ↻ Refresh Notifications
          </button>
        </div>

      </div>
    </div>
  );
}

export default HRNotifications;
