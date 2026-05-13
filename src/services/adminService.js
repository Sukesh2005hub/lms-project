import {
  adminMetrics,
  students,
  upcomingEvents,
} from "../data/mockData";

export const getAdminDashboard = () => ({
  metrics: adminMetrics,
  students,
  upcomingEvents,
});

export const getStudents = () => students;

export const getUpcomingEvents = () => upcomingEvents;

export const createStudent = (student) => ({
  ok: true,
  message: `${student.name} is ready to save when the database is connected.`,
});

export const createCourse = (course) => ({
  ok: true,
  message: `${course.title} is ready to publish when the database is connected.`,
});

export const createAssignment = (assignment) => ({
  ok: true,
  message: `${assignment.title} is ready to publish when the database is connected.`,
});

export const saveAttendance = () => ({
  ok: true,
  message: "Attendance selections are ready to save when the database is connected.",
});
