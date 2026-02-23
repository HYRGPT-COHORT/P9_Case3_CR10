import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./Pages/Auth/Login";
import Signup from "./Pages/Auth/Signup";

import ProtectedRoute from "./Routes/ProtectedRoute";

import OwnerDashboard from "./Pages/Owner/OwnerDashboard";
import CreateProject from "./Pages/Owner/CreateProject";
import CreateIssue from "./Pages/Owner/CreateIssue";
import IssueDetails from "./Pages/Owner/IssueDetails";
import EditIssue from "./Pages/Owner/EditIssue";

import AssigneeDashboard from "./Pages/Assignee/AssigneeDashboard";
import AssigneeIssueDetails from "./Pages/Assignee/AssigneeIssueDetails";

export default function App() {
  return (
    <Routes>

      {/* redirect root */}
      <Route path="/" element={<Navigate to="/login" />} />

      {/* public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* owner Routes */}
      <Route
        path="/owner/dashboard"
        element={
          <ProtectedRoute role="PROJECT_OWNER">
            <OwnerDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/owner/create-project"
        element={
          <ProtectedRoute role="PROJECT_OWNER">
            <CreateProject />
          </ProtectedRoute>
        }
      />

      <Route
        path="/owner/create-issue"
        element={
          <ProtectedRoute role="PROJECT_OWNER">
            <CreateIssue />
          </ProtectedRoute>
        }
      />

      <Route
        path="/owner/issue/:id"
        element={
          <ProtectedRoute role="PROJECT_OWNER">
            <IssueDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="/owner/edit-issue/:id"
        element={
          <ProtectedRoute role="PROJECT_OWNER">
            <EditIssue />
          </ProtectedRoute>
        }
      />

      {/* assignee Routes */}
      <Route
        path="/assignee/dashboard"
        element={
          <ProtectedRoute role="ASSIGNEE">
            <AssigneeDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/assignee/issue/:id"
        element={
          <ProtectedRoute role="ASSIGNEE">
            <AssigneeIssueDetails />
          </ProtectedRoute>
        }
      />

      {/* undefined routes */}
      <Route path="*" element={<Navigate to="/login" />} />

    </Routes>
  );
}
