import { useEffect, useState } from "react";

import {
  Navigate,
  useNavigate,
  useParams,
  useLocation,
} from "react-router-dom";

import PortalLayout from "../components/PortalLayout";

import {
  getAttendanceLog,
  getCompanyQuestions,
  getStudentCourseById,
  getStudentCourses,
  getStudentDashboard,
  getStudentNotifications,
  getStudentQuizzes,
  getStudentSchedule,
  getStudentTasks,
} from "../services/studentService";

const navItems = [
  { key: "dashboard", label: "Dashboard" },
  { key: "courses", label: "Courses" },
  { key: "course-playlist", label: "Course Playlist" },
  { key: "schedule", label: "Schedule" },
  { key: "assessments", label: "Assessments" },
  { key: "programming", label: "Programming" },
  { key: "company-questions", label: "Company Questions" },
  { key: "attendance", label: "Attendance" },
  { key: "notifications", label: "Notifications" },
  { key: "settings", label: "Settings" },
  { key: "profile", label: "Profile" },
];

const courseImageById = {
  "aws-architect":
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",

  "react-advanced":
    "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80",

  "core-java":
    "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",

  "web-development":
    "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80",

  "verbal-ability":
    "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80",

  "aptitude-quant":
    "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=80",

  "data-structures":
    "https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=1200&q=80",

  "sql-database":
    "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=1200&q=80",

  "python-fundamentals":
    "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1200&q=80",

  "devops-foundation":
    "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=1200&q=80",

  "system-design":
    "https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=1200&q=80",

  "communication-skills":
    "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
};

function StudentPortal() {
  const dashboard = getStudentDashboard();
  const studentCourses = getStudentCourses();
  const schedule = getStudentSchedule();
  const quizzes = getStudentQuizzes();
  const tasks = getStudentTasks();
  const companyQuestions = getCompanyQuestions();
  const attendanceLog = getAttendanceLog();
  const notifications = getStudentNotifications();

  const { section, courseId } = useParams();

  const navigate = useNavigate();

  const location = useLocation();

  const isCoursePlaylist =
    location.pathname.includes(
      "/student/course-playlist/"
    );

  const isCoursePlaylistIndex =
    location.pathname ===
    "/student/course-playlist";

  const currentSection = isCoursePlaylist
    ? "course-playlist"
    : (section || "dashboard");

  const selectedCourse = getStudentCourseById(courseId);

  const [activeToasts, setActiveToasts] =
    useState([]);

  useEffect(() => {
    const toastTimers = notifications.map(
      (message, index) =>
        window.setTimeout(() => {
          setActiveToasts((previousToasts) => [
            ...previousToasts,
            {
              id: `${message}-${index}`,
              message,
            },
          ]);
        }, index * 1200 + 500)
    );

    return () => {
      toastTimers.forEach((timer) =>
        window.clearTimeout(timer)
      );
    };
  }, [notifications]);

  useEffect(() => {
    if (!activeToasts.length) {
      return undefined;
    }

    const removeTimer = window.setTimeout(() => {
      setActiveToasts((previousToasts) =>
        previousToasts.slice(1)
      );
    }, 4200);

    return () => {
      window.clearTimeout(removeTimer);
    };
  }, [activeToasts]);

  const dismissToast = (id) => {
    setActiveToasts((previousToasts) =>
      previousToasts.filter(
        (toast) => toast.id !== id
      )
    );
  };

  if (
    !navItems.some(
      (item) => item.key === currentSection
    ) &&
    !isCoursePlaylist
  ) {
    return (
      <Navigate
        to="/student/dashboard"
        replace
      />
    );
  }

  if (isCoursePlaylist && !selectedCourse) {
    return (
      <Navigate
        to="/student/courses"
        replace
      />
    );
  }

  return (
    <PortalLayout
      title="Student Portal"
      subtitle="Learning and progress center"
      navItems={navItems}
      basePath="/student"
    >

      {/* TOASTS */}

      <div className="student-toast-stack">
        {activeToasts.map((toast) => (
          <article
            className="student-toast"
            key={toast.id}
          >
            <p>{toast.message}</p>

            <button
              type="button"
              onClick={() =>
                dismissToast(toast.id)
              }
            >
              Close
            </button>
          </article>
        ))}
      </div>

      {/* DASHBOARD */}

      {currentSection === "dashboard" && (
        <div className="stack">

          <div className="welcome-banner">
            <h2>Welcome Back</h2>

            <p>
              Continue your learning journey
              with CloudLearn LMS.
            </p>
          </div>

          <div className="grid-3">
            {dashboard.metrics.map((metric) => (
              <article
                className="tile dashboard-card"
                key={metric.label}
              >
                <h3>{metric.label}</h3>

                <h1>{metric.value}</h1>

                <p className="muted">
                  Performance updated this week
                </p>
              </article>
            ))}
          </div>

          <article className="tile">
            <h3>AWS & DevOps Progress</h3>

            <div className="progress">
              <div
                className="progress-fill"
                style={{ width: `${dashboard.progress}%` }}
              ></div>
            </div>

            <p className="muted">
              {dashboard.progress}% Completed
            </p>
          </article>

          <article className="tile">
            <h3>Recent Activities</h3>

            <ul className="activity-list styled-list">
              {dashboard.activities.map((activity) => (
                <li key={activity}>{activity}</li>
              ))}
            </ul>
          </article>

        </div>
      )}

      {/* COURSES */}

      {currentSection === "courses" && (
        <div className="course-grid">
          {studentCourses.map((course) => (
            <button
              key={course.id}
              type="button"
              className="course-box"
              style={{
                backgroundImage: `linear-gradient(
                  180deg,
                  rgba(15, 23, 42, 0.18),
                  rgba(2, 6, 23, 0.8)
                ), url(${
                  courseImageById[course.id]
                })`,
              }}
              onClick={() =>
                navigate(
                  `/student/course-playlist/${course.id}`
                )
              }
            >
              <div className="course-box-footer">
                <h3>{course.title}</h3>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* COURSE PLAYLIST */}

      {currentSection === "course-playlist" &&
        isCoursePlaylistIndex && (
          <div className="stack">

            <article className="playlist-picker-hero">
              <div>
                <h2>Select a Course Playlist</h2>

                <p>
                  Choose a course to view lessons,
                  video links, and current progress.
                </p>
              </div>
            </article>

            <div className="playlist-picker-grid">
              {studentCourses.map((course) => (
                <button
                  key={course.id}
                  type="button"
                  className="playlist-picker-card"
                  onClick={() =>
                    navigate(
                      `/student/course-playlist/${course.id}`
                    )
                  }
                >
                  <span>{course.title}</span>

                  <strong>
                    {course.progress}% complete
                  </strong>
                </button>
              ))}
            </div>

          </div>
        )}

      {currentSection === "course-playlist" &&
        selectedCourse && (
          <article className="tile">

            <button
              type="button"
              className="playlist-back-btn"
              onClick={() =>
                navigate("/student/courses")
              }
            >
              Back to Courses
            </button>

            <h3>
              {selectedCourse.title} Playlist
            </h3>

            <p className="muted">
              Progress:
              {" "}
              {selectedCourse.progress}%
            </p>

            <ol className="playlist-list">
              {selectedCourse.videos.map(
                (video, index) => (
                  <li key={video.title}>
                    <a
                      href={video.source}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="lesson-number">
                        {index + 1}
                      </span>

                      {video.title}
                    </a>
                  </li>
                )
              )}
            </ol>

          </article>
        )}

      {/* SCHEDULE */}

      {currentSection === "schedule" && (
        <div className="stack">
          {schedule.map((item) => (
            <article
              className="tile"
              key={`${item.day}-${item.event}`}
            >
              <h3>
                {item.day} - {item.time}
              </h3>

              <p>{item.event}</p>
            </article>
          ))}
        </div>
      )}

      {/* ASSESSMENTS */}

      {currentSection === "assessments" && (
        <div className="stack">
          {quizzes.map((quiz) => (
            <article
              className="tile"
              key={quiz.name}
            >
              <h3>{quiz.name}</h3>

              <p>
                Questions:
                {" "}
                {quiz.questions}
              </p>

              <p>
                Status:
                {" "}
                {quiz.status}
              </p>

              <button type="button">
                Start Quiz
              </button>
            </article>
          ))}
        </div>
      )}

      {/* PROGRAMMING */}

      {currentSection === "programming" && (
        <div className="stack">
          {tasks.map((task) => (
            <article
              className="tile"
              key={task.title}
            >
              <h3>{task.title}</h3>

              <p>{task.track}</p>

              <p>{task.description}</p>

              <button type="button">
                Create New Project
              </button>
            </article>
          ))}
        </div>
      )}

      {/* COMPANY QUESTIONS */}

      {currentSection ===
        "company-questions" && (
        <article className="tile">

          <h3>
            Company Questions Repository
          </h3>

          <ul className="question-list">
            {companyQuestions.map((item) => (
              <li key={item.question}>
                <p>{item.question}</p>

                <a
                  href={item.answerLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Answer ({item.source})
                </a>
              </li>
            ))}
          </ul>

        </article>
      )}

      {/* ATTENDANCE */}

      {currentSection === "attendance" && (
        <div className="stack">
          {attendanceLog.map((item) => (
            <article
              className="tile"
              key={`${item.date}-${item.className}`}
            >
              <h3>{item.className}</h3>

              <p>{item.date}</p>

              <p>
                Status:
                {" "}
                {item.status}
              </p>
            </article>
          ))}
        </div>
      )}

      {/* NOTIFICATIONS */}

      {currentSection ===
        "notifications" && (
        <article className="tile">

          <h3>Recent Notifications</h3>

          <ul className="styled-list">
            {notifications.map((message) => (
              <li key={message}>
                {message}
              </li>
            ))}
          </ul>

        </article>
      )}

      {/* SETTINGS */}

      {currentSection === "settings" && (
        <article className="tile">

          <h3>Settings</h3>

          <p>Account Management</p>

          <div className="form-grid">

            <input
              type="text"
              placeholder="Full Name"
            />

            <input
              type="email"
              placeholder="Email"
            />

            <input
              type="password"
              placeholder="New Password"
            />

            <button type="button">
              Save Settings
            </button>

          </div>

        </article>
      )}

      {/* PROFILE */}

      {currentSection === "profile" && (
        <article className="tile">

          <h3>Student Profile</h3>

          <div className="profile-grid">
            <p>
              <span>Name</span>
              <strong>SUKESH</strong>
            </p>

            <p>
              <span>Email</span>
              <strong>
                sukesh.learner@example.com
              </strong>
            </p>

            <p>
              <span>Track</span>
              <strong>
                Cloud + Full Stack Development
              </strong>
            </p>

            <p>
              <span>Student ID</span>
              <strong>STU-1001</strong>
            </p>
          </div>

        </article>
      )}

    </PortalLayout>
  );
}

export default StudentPortal;

