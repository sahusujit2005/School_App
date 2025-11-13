import { useState } from "react";
import Header from "../../components/Header/Header";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./TeacherDashboard.css";

const TeacherDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  // Mock data for teacher's classes
  const myClasses = [
    { id: 1, name: "Class 10A", subject: "Mathematics", students: 35 },
    { id: 2, name: "Class 9B", subject: "Science", students: 32 },
    { id: 3, name: "Class 11A", subject: "Physics", students: 28 },
  ];

  const handleLogout = () => {
    // Handle logout logic
    console.log("Logout clicked");
  };

  const handleSidebarItemClick = (itemId) => {
    setActiveTab(itemId);
    // Handle navigation based on itemId
    console.log("Navigating to:", itemId);
  };

  return (
    <div className="teacher-dashboard">
      <Header
        title="Teacher Dashboard"
        userRole="Teacher"
        userName="Teacher User"
        onLogout={handleLogout}
      />

      <div className="dashboard-layout">
        <Sidebar
          userRole="teacher"
          activeItem={activeTab}
          onItemClick={handleSidebarItemClick}
        />

        <div className="dashboard-content">
          {/* My Classes Overview */}
          <div className="section">
            <h2>My Classes</h2>
            <div className="classes-grid">
              {myClasses.map((classItem) => (
                <div key={classItem.id} className="class-card">
                  <h3>{classItem.name}</h3>
                  <p className="subject">{classItem.subject}</p>
                  <p className="students">{classItem.students} Students</p>
                  <div className="class-actions">
                    <button className="btn-primary">Take Attendance</button>
                    <button className="btn-secondary">Add Homework</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="section">
            <h2>Quick Actions</h2>
            <div className="quick-actions">
              <button className="action-button">Take Attendance</button>
              <button className="action-button">Add Homework</button>
              <button className="action-button">Post Notice</button>
              <button className="action-button">Enter Marks</button>
            </div>
          </div>

          {/* Recent Notices */}
          <div className="section">
            <h2>Recent Notices</h2>
            <div className="notices-list">
              <div className="notice-item">
                <h4>Exam Schedule</h4>
                <p>Term 2 exams will be held from March 15-25, 2023</p>
                <span className="time">Posted 2 days ago</span>
              </div>
              <div className="notice-item">
                <h4>Parent-Teacher Meeting</h4>
                <p>Scheduled for March 10, 2023 at 3:00 PM</p>
                <span className="time">Posted 1 week ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
