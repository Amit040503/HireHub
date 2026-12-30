import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import Home from "./pages/Home";
import Jobs from "./pages/public/Jobs";
import JobDetails from "./pages/public/JobDetails";
import About from "./pages/public/About";
import Register from "./pages/public/Register";
import Login from "./pages/public/Login";
import ForgotPassword from "./pages/public/ForgetPassword";
import Footer from "./components/layout/Footer";
import NotFound from "./pages/public/NotFound";
import MyApplications from "./pages/candidate/MyApplications";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import RecruiterDashboard from "./pages/recruiter/RecruiterDashboard";
import ManageJobs from "./pages/recruiter/ManageJobs";
import PostJob from "./pages/recruiter/PostJob";
import EditJob from "./pages/recruiter/EditJob";
import RecruiterApplications from "./services/RecruiterApplications";
import ResumeAnalyzer from "./pages/public/ResumeAnalyzer";
import Profile from "./pages/candidate/Profile";


function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        richColors
        closeButton
        duration={3000}
      />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/about" element={<About />} />

        {/* Authentication Routes */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        {/* Candidate Protected Routes */}
        <Route
          path="/my-applications"
          element={
            <ProtectedRoute allowedRoles={["job-seeker"]}>
              <MyApplications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute allowedRoles={["job-seeker", "recruiter"]}>
              <Profile />
            </ProtectedRoute>
          }
        />
        {/* Recruiter Protected Routes */}
        <Route
          path="/recruiter/dashboard"
          element={
            <ProtectedRoute allowedRoles={["recruiter"]}>
              <RecruiterDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recruiter/jobs"
          element={
            <ProtectedRoute allowedRoles={["recruiter"]}>
              <ManageJobs />
            </ProtectedRoute>
          }
        />

        <Route
          path="/recruiter/post-job"
          element={
            <ProtectedRoute allowedRoles={["recruiter"]}>
              <PostJob />
            </ProtectedRoute>
          }
        />

        <Route
          path="/recruiter/jobs/:id/edit"
          element={
            <ProtectedRoute allowedRoles={["recruiter"]}>
              <EditJob />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recruiter/jobs/:jobId/applications"
          element={
            <ProtectedRoute allowedRoles={["recruiter"]}>
              <RecruiterApplications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/resume-analyzer"
          element={<ResumeAnalyzer />}
        />
        {/* Other Routes */}
        <Route path="/footer" element={<Footer />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;