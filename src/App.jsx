
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import StudentPortal from "./pages/StudentPortal";
import AdminPortal from "./pages/AdminPortal";
import CourseDetail from "./pages/CourseDetail";
import ProtectedRoute from "./components/ProtectedRoute";

import "./style.css";
import "./student-portal.css";
import "./adminportal.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= AUTH ================= */}

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        {/* ================= STUDENT ================= */}

        {/* Default Student Route */}
        <Route
          path="/student"
          element={
            <Navigate
              to="/student/dashboard"
              replace
            />
          }
        />

        {/* Student Sections */}
        <Route
          path="/student/:section"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentPortal />
            </ProtectedRoute>
          }
        />

        {/* Course Playlist */}
        <Route
          path="/student/course-playlist/:courseId"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentPortal />
            </ProtectedRoute>
          }
        />

        {/* ================= ADMIN ================= */}

        {/* Default Admin Route */}
        <Route
          path="/admin"
          element={
            <Navigate
              to="/admin/dashboard"
              replace
            />
          }
        />

        {/* Admin Sections */}
        <Route
          path="/admin/:section"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminPortal />
            </ProtectedRoute>
          }
        />

        {/* ================= OPTIONAL ================= */}

        <Route
          path="/course/:id"
          element={<CourseDetail />}
        />

        {/* ================= FALLBACK ================= */}

        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
