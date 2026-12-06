
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";

// Candidate pages
import CandidateDashboard from "./candidate/CandidateDashboard";
import JobDetails from "./candidate/JobDetails";
import ApplyJob from "./candidate/ApplyJob";
import CandidateProfile from "./candidate/CandidateProfile";
import CreateProfile from "./candidate/CreateProfile";
import EditProfile from "./candidate/EditProfile";
import MyApplications from "./candidate/MyApplications";

// HR pages
import HRDashboard from "./hr/HRDashboard";
import ManageApplications from "./hr/ManageApplications";
import ManageJobs from "./hr/ManageJobs";
import HRNotifications from "./hr/HRNotifications";
import ApplicationDetails from "./hr/ApplicationDetails";
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default Routes */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Candidate Routes */}
        <Route element={<ProtectedRoute allowedRoles={["CANDIDATE"]} />}>
          <Route path="/candidate" element={<CandidateDashboard />} />

          <Route path="/candidate/job/:jobId" element={<JobDetails />} />

          <Route path="/candidate/apply/:jobId" element={<ApplyJob />} />

          <Route path="/candidate/profile" element={<CandidateProfile />} />

          <Route path="/candidate/create-profile" element={<CreateProfile />} />

          <Route path="/candidate/edit-profile" element={<EditProfile />} />

          <Route path="/candidate/applications" element={<MyApplications />} />
        </Route>

        {/* HR Routes */}
        <Route element={<ProtectedRoute allowedRoles={["HR"]} />}>
          <Route path="/hr/dashboard" element={<HRDashboard />} />

          <Route path="/hr/applications" element={<ManageApplications />} />

          <Route path="/hr/jobs" element={<ManageJobs />} />

          <Route path="/hr/notifications" element={<HRNotifications />} />
        </Route>
          <Route
  path="/hr/applications/:applicationId"
  element={<ApplicationDetails />}
/>
        {/* Admin Route */}
        <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
          <Route path="/admin" element={<h1>Admin Dashboard</h1>} />
        </Route>

        {/* Invalid Route */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
