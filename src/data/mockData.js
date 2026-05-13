export const studentMetrics = [
  { label: "Top Performance", value: "Cloud Security - 94%" },
  { label: "Enrolled Courses", value: "12" },
  { label: "Completed Lessons", value: "26" },
  { label: "Hours Spent", value: "74h" },
  { label: "Weekly Attendance", value: "89%" },
];

export const studentCourses = [
  {
    id: "aws-architect",
    title: "AWS Solution Architect",
    progress: 62,
    videos: [
      { title: "Intro to AWS Architecture", source: "https://youtu.be/Ia-UEYYR44s" },
      { title: "VPC and Networking", source: "https://youtu.be/x2vrg7HuM6g" },
      { title: "Storage and Databases", source: "https://youtu.be/7M5Q2A4w8S8" },
    ]
  },
  {
    id: "react-advanced",
    title: "React Advanced",
    progress: 48,
    videos: [
      { title: "Performance Optimization", source: "https://youtu.be/f687hBjwFcM" },
      { title: "Routing and Guards", source: "https://youtu.be/WfMH4TdyQrg" },
    ],
  },
  {
    id: "core-java",
    title: "Core Java Classes",
    progress: 35,
    videos: [
      { title: "Java Basics and JVM", source: "https://youtu.be/eIrMbAQSU34" },
      { title: "OOP Concepts in Java", source: "https://youtu.be/BSVKUk58K6U" },
      { title: "Collections and Streams", source: "https://youtu.be/zI4qjQ0xQAU" },
    ],
  },
  {
    id: "web-development",
    title: "Web Development",
    progress: 28,
    videos: [
      { title: "HTML and CSS Foundations", source: "https://youtu.be/mU6anWqZJcc" },
      { title: "JavaScript Essentials", source: "https://youtu.be/PkZNo7MFNFg" },
      { title: "Responsive UI Projects", source: "https://youtu.be/srvUrASNj0s" },
    ],
  },
  {
    id: "verbal-ability",
    title: "Verbal Ability Classes",
    progress: 52,
    videos: [
      { title: "Reading Comprehension Strategies", source: "https://youtu.be/6s8M4NO7tGQ" },
      { title: "Vocabulary and Word Usage", source: "https://youtu.be/5M4fIyxr0I0" },
      { title: "Grammar and Sentence Correction", source: "https://youtu.be/8hly31xKli0" },
    ],
  },
  {
    id: "aptitude-quant",
    title: "Quantitative Aptitude",
    progress: 44,
    videos: [
      { title: "Number Systems Basics", source: "https://youtu.be/1Q8fG0TtVAY" },
      { title: "Time and Work Shortcuts", source: "https://youtu.be/GD8YQyV0v4w" },
      { title: "Percentages and Profit Loss", source: "https://youtu.be/2wV3f9yI9Xw" },
    ],
  },
  {
    id: "data-structures",
    title: "Data Structures and Algorithms",
    progress: 31,
    videos: [
      { title: "Arrays and Strings Patterns", source: "https://youtu.be/8hly31xKli0" },
      { title: "Linked List and Stack", source: "https://youtu.be/RBSGKlAvoiM" },
      { title: "Binary Trees and Traversal", source: "https://youtu.be/fAAZixBzIAI" },
    ],
  },
  {
    id: "sql-database",
    title: "SQL and Database Design",
    progress: 57,
    videos: [
      { title: "SQL Basics for Beginners", source: "https://youtu.be/7S_tz1z_5bA" },
      { title: "Joins and Subqueries", source: "https://youtu.be/J382xw3R0qA" },
      { title: "Database Normalization", source: "https://youtu.be/GFQaEYEc8_8" },
    ],
  },
  {
    id: "python-fundamentals",
    title: "Python Fundamentals",
    progress: 39,
    videos: [
      { title: "Python Syntax and Variables", source: "https://youtu.be/_uQrJ0TkZlc" },
      { title: "Functions and Modules", source: "https://youtu.be/9Os0o3wzS_I" },
      { title: "File Handling and Exceptions", source: "https://youtu.be/Uh2ebFW8OYM" },
    ],
  },
  {
    id: "devops-foundation",
    title: "DevOps Foundation",
    progress: 46,
    videos: [
      { title: "DevOps Lifecycle Overview", source: "https://youtu.be/0yWAtQ6wYNM" },
      { title: "Git and CI CD Basics", source: "https://youtu.be/scEDHsr3APg" },
      { title: "Docker Intro", source: "https://youtu.be/pTFZFxd4hOI" },
    ],
  },
  {
    id: "system-design",
    title: "System Design Basics",
    progress: 22,
    videos: [
      { title: "Scalability Fundamentals", source: "https://youtu.be/xpDnVSmNFX0" },
      { title: "Caching and Load Balancing", source: "https://youtu.be/BGf9RjARedE" },
      { title: "Designing URL Shortener", source: "https://youtu.be/i9qyYF5fGJc" },
    ],
  },
  {
    id: "communication-skills",
    title: "Communication Skills",
    progress: 64,
    videos: [
      { title: "Interview Communication Tips", source: "https://youtu.be/HAnw168huqA" },
      { title: "Presentation Skills Essentials", source: "https://youtu.be/vs9H0KzK4d8" },
      { title: "Professional Email Writing", source: "https://youtu.be/t4hQ9SxG5sM" },
    ],
  },
];

export const schedule = [
  { day: "Mon", event: "AWS Live Class", time: "09:00 AM" },
  { day: "Tue", event: "Quiz - Cloud Basics", time: "02:00 PM" },
  { day: "Thu", event: "Programming Project Review", time: "11:30 AM" },
];

export const quizzes = [
  { name: "AWS Fundamentals Quiz", questions: 20, status: "Uploaded" },
  { name: "Linux for DevOps", questions: 15, status: "Uploaded" },
];

export const tasks = [
  {
    title: "Create a REST API",
    track: "Development Student",
    description: "Build CRUD endpoints for student and course models using your preferred stack.",
  },
];

export const companyQuestions = [
  {
    question: "What is the difference between EC2 and Lambda in AWS?",
    answerLink: "https://www.geeksforgeeks.org/aws-lambda-vs-ec2/",
    source: "GeeksforGeeks",
  },
  {
    question: "How does load balancing work in AWS?",
    answerLink: "https://aws.amazon.com/elasticloadbalancing/",
    source: "AWS Docs",
  },
  {
    question: "What are React Hooks and why are they useful?",
    answerLink: "https://react.dev/learn/reusing-logic-with-custom-hooks",
    source: "React Docs",
  },
  {
    question: "Explain SQL normalization with examples.",
    answerLink: "https://www.geeksforgeeks.org/introduction-of-database-normalization/",
    source: "GeeksforGeeks",
  },
  {
    question: "What is the difference between process and thread in Java?",
    answerLink: "https://www.geeksforgeeks.org/difference-between-process-and-thread/",
    source: "GeeksforGeeks",
  },
  {
    question: "What is REST API and what are HTTP methods?",
    answerLink: "https://www.geeksforgeeks.org/rest-api-architectural-constraints/",
    source: "GeeksforGeeks",
  },
  {
    question: "What is CAP theorem in distributed systems?",
    answerLink: "https://www.geeksforgeeks.org/cap-theorem-practice-system-design/",
    source: "GeeksforGeeks",
  },
];

export const attendanceLog = [
  { date: "2026-04-21", className: "AWS Class", status: "Present" },
  { date: "2026-04-22", className: "DevOps Class", status: "Present" },
  { date: "2026-04-24", className: "React Class", status: "Absent" },
];

export const notifications = [
  "New assignment uploaded for AWS Solution Architect.",
  "Tomorrow: Linux quiz at 2 PM.",
  "Your attendance dropped below 90% this week.",
];

export const adminMetrics = [
  { label: "Total Students", value: "1,248" },
  { label: "Active Courses", value: "18" },
  { label: "Completion Rate", value: "73%" },
  { label: "Attendance Rate", value: "86%" },
];

export const students = [
  { id: "STU-1001", name: "ARHAAN", email: "arhaan@example.com", course: "AWS Solution Architect" },
  { id: "STU-1002", name: "RAHUL", email: "rahul@example.com", course: "React Advanced" },
  { id: "STU-CUSTOM-44", name: "Dev Patel", email: "dev@example.com", course: "Java Full Stack" },
];

export const upcomingEvents = [
  { title: "Mock Interview Week", date: "2026-05-02" },
  { title: "Placement Readiness Webinar", date: "2026-05-05" },
  { title: "Final Assessment Window", date: "2026-05-09" },
];
