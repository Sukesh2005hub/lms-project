import {
  attendanceLog,
  companyQuestions,
  notifications,
  quizzes,
  schedule,
  studentCourses,
  studentMetrics,
  tasks,
} from "../data/mockData";

export const getStudentDashboard = () => ({
  metrics: studentMetrics,
  progress: 68,
  activities: [
    "Completed AWS EC2 Module",
    "Submitted DevOps Assignment",
    "Attended Cloud Workshop",
    "Updated Profile Information",
  ],
});

export const getStudentCourses = () => studentCourses;

export const getStudentCourseById = (courseId) =>
  studentCourses.find((course) => course.id === courseId);

export const getStudentSchedule = () => schedule;

export const getStudentQuizzes = () => quizzes;

export const getStudentTasks = () => tasks;

export const getCompanyQuestions = () => companyQuestions;

export const getAttendanceLog = () => attendanceLog;

export const getStudentNotifications = () => notifications;
