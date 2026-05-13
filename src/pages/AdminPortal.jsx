import { useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import PortalLayout from "../components/PortalLayout";
import {
  createAssignment,
  createCourse,
  createStudent,
  getAdminDashboard,
  saveAttendance,
} from "../services/adminService";

const navItems = [
  { key: "dashboard", label: "Dashboard Overview" },
  { key: "students", label: "Student Management" },
  { key: "create-student", label: "Create Student" },
  { key: "create-course", label: "Create Course" },
  { key: "assignments", label: "Add Assignments" },
  { key: "mark-attendance", label: "Mark Attendance" },
  { key: "reports", label: "Export Reports" },
  { key: "events", label: "Upcoming Events" },
];

function AdminPortal() {
  const dashboard = getAdminDashboard();
  const adminMetrics = dashboard.metrics;
  const students = dashboard.students;
  const upcomingEvents = dashboard.upcomingEvents;
  const [statusMessage, setStatusMessage] = useState("");

  const { section } = useParams();

  const currentSection = section || "dashboard";

  if (!navItems.some((item) => item.key === currentSection)) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const showStatus = (result) => {
    if (result.ok) {
      setStatusMessage(result.message);
    }
  };

  const handleCreateStudent = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    showStatus(
      createStudent({
        name: formData.get("name"),
        email: formData.get("email"),
        course: formData.get("course"),
      })
    );

    event.currentTarget.reset();
  };

  const handleCreateCourse = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    showStatus(
      createCourse({
        title: formData.get("title"),
        instructor: formData.get("instructor"),
        playlistUrl: formData.get("playlistUrl"),
      })
    );

    event.currentTarget.reset();
  };

  const handleCreateAssignment = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    showStatus(
      createAssignment({
        title: formData.get("title"),
        instructions: formData.get("instructions"),
      })
    );

    event.currentTarget.reset();
  };

  const handleSaveAttendance = (event) => {
    event.preventDefault();
    showStatus(saveAttendance());
  };

  return (
    <PortalLayout
      title="Admin Portal"
      subtitle="Institution Control Center"
      navItems={navItems}
      basePath="/admin"
    >
      {statusMessage && (
        <div className="status-banner">
          {statusMessage}
        </div>
      )}

      {/* DASHBOARD */}
      {currentSection === "dashboard" && (
        <>
          <div className="grid-3">
            {adminMetrics.map((metric) => (
              <article
                className="tile admin-metric-card"
                key={metric.label}
              >
                <h3>{metric.label}</h3>
                <p>{metric.value}</p>
              </article>
            ))}
          </div>

          <div className="dashboard-section">
            <h3>Quick Actions</h3>

            <div className="quick-actions-grid">
              <div className="quick-action-card">
                <h4>Create Student</h4>
                <p>Add new student accounts</p>
              </div>

              <div className="quick-action-card">
                <h4>Create Course</h4>
                <p>Publish new learning tracks</p>
              </div>

              <div className="quick-action-card">
                <h4>Add Assignment</h4>
                <p>Create quizzes and tasks</p>
              </div>

              <div className="quick-action-card">
                <h4>Export Reports</h4>
                <p>Download analytics reports</p>
              </div>
            </div>
          </div>

          <div className="dashboard-lower-grid">
            <section className="dashboard-section">
              <h3>Upcoming Events</h3>

              <div className="event-list compact-list">
                {upcomingEvents.map((event) => (
                  <div className="event-card" key={event.title}>
                    <h4>{event.title}</h4>
                    <p className="meta-text">{event.date}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="dashboard-section">
              <h3>Recent Students</h3>

              <div className="compact-list">
                {students.slice(0, 4).map((student) => (
                  <div className="event-card" key={student.id}>
                    <h4>{student.name}</h4>
                    <p className="meta-text">
                      {student.course}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </>
      )}

      {/* STUDENTS */}
      {currentSection === "students" && (
        <div className="tile table-card">
          <h2>Students</h2>

          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.course}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* CREATE STUDENT */}
      {currentSection === "create-student" && (
        <div className="tile form-card">
          <h2>Create Student</h2>

          <form
            className="admin-form"
            onSubmit={handleCreateStudent}
          >
            <input name="name" type="text" placeholder="Student Name" required />
            <input name="email" type="email" placeholder="Email Address" required />
            <input name="course" type="text" placeholder="Course Name" required />

            <button type="submit">
              Create Student
            </button>
          </form>
        </div>
      )}

      {/* CREATE COURSE */}
      {currentSection === "create-course" && (
        <div className="tile form-card">
          <h2>Create Course</h2>

          <form
            className="admin-form"
            onSubmit={handleCreateCourse}
          >
            <input name="title" type="text" placeholder="Course Title" required />
            <input name="instructor" type="text" placeholder="Instructor Name" required />
            <input name="playlistUrl" type="url" placeholder="YouTube Playlist URL" required />

            <button type="submit">
              Publish Course
            </button>
          </form>
        </div>
      )}

      {/* ASSIGNMENTS */}
      {currentSection === "assignments" && (
        <div className="tile form-card">
          <h2>Add Assignments</h2>

          <form
            className="admin-form"
            onSubmit={handleCreateAssignment}
          >
            <input name="title" type="text" placeholder="Assignment Title" required />
            <textarea name="instructions" placeholder="Assignment Instructions" required></textarea>

            <button type="submit">
              Publish Assignment
            </button>
          </form>
        </div>
      )}

      {/* ATTENDANCE */}
      {currentSection === "mark-attendance" && (
        <div className="tile table-card">
          <h2>Mark Attendance</h2>

          <form onSubmit={handleSaveAttendance}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.name}</td>

                    <td>
                      <select name={`attendance-${student.id}`}>
                        <option>Present</option>
                        <option>Absent</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <button className="table-action-btn" type="submit">
              Save Attendance
            </button>
          </form>
        </div>
      )}

      {/* REPORTS */}
      {currentSection === "reports" && (
        <div className="tile">
          <h2>Export Reports</h2>

          <div className="quick-actions-grid">
            <div className="quick-action-card">
              <h4>Attendance Report</h4>
              <p>Download student attendance data</p>
            </div>

            <div className="quick-action-card">
              <h4>Performance Report</h4>
              <p>Download assessment analytics</p>
            </div>
          </div>
        </div>
      )}

      {/* EVENTS */}
      {currentSection === "events" && (
        <div className="tile">
          <h2>Upcoming Events</h2>

          <div className="event-list">
            {upcomingEvents.map((event) => (
              <div className="event-card" key={event.title}>
                <h4>{event.title}</h4>
                <p className="meta-text">{event.date}</p>
              </div>
            ))}
          </div>
        </div>
      )}

    </PortalLayout>
  );
}

export default AdminPortal;

