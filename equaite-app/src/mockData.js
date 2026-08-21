export const initialStudentData = {
  studentInfo: {
    name: "Dawood",
    id: "STU-88219",
    enrolledCourses: ["Python Programming", "Data Structures", "AI Foundations"],
    overallProgress: "82%"
  },
  assignments: [
    { id: 101, title: "Task Management API Implementation", dueDate: "2026-08-25", status: "In Progress", grade: "Pending" },
    { id: 102, title: "Data Analysis with Pandas", dueDate: "2026-08-18", status: "Submitted", grade: "95/100" },
    { id: 103, title: "OOP Foundations Set", dueDate: "2026-08-10", status: "Graded", grade: "88/100" }
  ],
  announcements: [
    { id: 1, title: "Office Hours Shifted", date: "2026-08-20", author: "Prof. Ahmed", message: "This week's office hours will be held virtually." },
    { id: 2, title: "Assignment 2 Released", date: "2026-08-15", author: "Prof. Ahmed", message: "Task Management assignment is now live." }
  ]
};

export const initialTeacherData = {
  teacherInfo: {
    name: "Instructor View",
    department: "Computer Science",
    activeClasses: 3,
    totalStudents: 124
  },
  submissionsToGrade: [
    { id: 201, studentName: "Sarah Khan", assignment: "Task Management API", submittedAt: "2026-08-21 14:30", status: "Needs Review" },
    { id: 202, studentName: "Ali Raza", assignment: "Task Management API", submittedAt: "2026-08-21 11:15", status: "Needs Review" },
    { id: 203, studentName: "Usman Tariq", assignment: "Data Analysis with Pandas", submittedAt: "2026-08-20 09:00", status: "Needs Review" }
  ],
  classAnalytics: [
    { course: "Python Programming", averageGrade: "86%", attendanceRate: "92%" },
    { course: "Data Structures", averageGrade: "78%", attendanceRate: "88%" },
    { course: "AI Foundations", averageGrade: "91%", attendanceRate: "95%" }
  ]
};