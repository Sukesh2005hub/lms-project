import { useParams } from "react-router-dom";
import PortalLayout from "../components/PortalLayout";
import { studentCourses } from "../data/mockData";


const navItems = [
  { key: "dashboard", label: "Dashboard" },
  { key: "courses", label: "Courses" },
  { key: "schedule", label: "Schedule" },
  { key: "assessments", label: "Assessments" },
  { key: "attendance", label: "Attendance" },
  { key: "profile", label: "Profile" },
];

function CourseDetail() {
  const { id } = useParams();

  const course = studentCourses.find((c) => c.id === id);

  if (!course) {
    return <h2>Course Not Found</h2>;
  }

  return (
    <PortalLayout
      title="Student Portal"
      subtitle="Learning and progress center"
      navItems={navItems}
      basePath="/student"
    >
      <div className="tile">
        <h2>{course.title} Playlist</h2>

        <p style={{ marginBottom: "20px" }}>
          Progress: {course.progress}%
        </p>

        {course.videos.map((video, index) => (
          <div
            key={index}
            className="tile"
            style={{ marginBottom: "14px" }}
          >
            <a
              href={video.source}
              target="_blank"
              rel="noreferrer"
              style={{
                textDecoration: "none",
                color: "#2563eb",
                fontWeight: "600",
                fontSize: "16px",
              }}
            >
              ▶ {video.title}
            </a>
          </div>
        ))}
      </div>
    </PortalLayout>
  );
}

export default CourseDetail;