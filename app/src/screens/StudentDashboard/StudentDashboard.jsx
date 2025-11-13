import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header/Header";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./StudentDashboard.css";

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const navigate = useNavigate();

  // Mock data for student's subjects
  const mySubjects = [
    { id: 1, name: "Mathematics", attendance: 95, teacher: "Mr. Johnson" },
    { id: 2, name: "Science", attendance: 87, teacher: "Mrs. Smith" },
    { id: 3, name: "English", attendance: 92, teacher: "Ms. Williams" },
    { id: 4, name: "History", attendance: 88, teacher: "Mr. Brown" },
  ];

  // Mock data for homework
  const homework = [
    {
      id: 1,
      subject: "Mathematics",
      title: "Algebra Exercises",
      dueDate: "2023-03-15",
      status: "pending",
    },
    {
      id: 2,
      subject: "Science",
      title: "Lab Report",
      dueDate: "2023-03-18",
      status: "completed",
    },
    {
      id: 3,
      subject: "English",
      title: "Essay Writing",
      dueDate: "2023-03-20",
      status: "pending",
    },
  ];

  const handleLogout = () => {
    // Handle logout logic
    console.log("Logout clicked");
    // Navigate to login page
    navigate("/login");
  };

  const handleSidebarItemClick = (itemId) => {
    setActiveTab(itemId);
    // Handle navigation based on itemId
    console.log("Navigating to:", itemId);
  };

  return (
    <div className="student-dashboard">
      <Header
        title="Student Dashboard"
        userRole="Student"
        userName="Student User"
        onLogout={handleLogout}
      />

      <div className="dashboard-layout">
        <Sidebar
          userRole="student"
          activeItem={activeTab}
          onItemClick={handleSidebarItemClick}
        />

        <div className="dashboard-content">
          {/* My Subjects and Attendance */}
          <div className="section">
            <h2>My Subjects & Attendance</h2>
            <div className="subjects-grid">
              {mySubjects.map((subject) => (
                <div key={subject.id} className="subject-card">
                  <h3>{subject.name}</h3>
                  <p className="teacher">Teacher: {subject.teacher}</p>
                  <div className="attendance">
                    <span>Attendance: </span>
                    <span
                      className={`attendance-value ${
                        subject.attendance >= 90 ? "good" : "warning"
                      }`}
                    >
                      {subject.attendance}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Homework & Assignments */}
          <div className="section">
            <h2>Homework & Assignments</h2>
            <div className="homework-list">
              {homework.map((item) => (
                <div key={item.id} className="homework-item">
                  <div className="homework-info">
                    <h4>{item.title}</h4>
                    <p className="subject">{item.subject}</p>
                    <p className="due-date">Due: {item.dueDate}</p>
                  </div>
                  <div className="homework-status">
                    <span className={`status ${item.status}`}>
                      {item.status.charAt(0).toUpperCase() +
                        item.status.slice(1)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Exams */}
          <div className="section">
            <h2>Upcoming Exams</h2>
            <div className="exams-list">
              <div className="exam-item">
                <h4>Mathematics Mid-Term</h4>
                <p>Date: March 15, 2023</p>
                <p>Syllabus: Algebra, Geometry</p>
              </div>
              <div className="exam-item">
                <h4>Science Practical</h4>
                <p>Date: March 18, 2023</p>
                <p>Syllabus: Physics Experiments</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
