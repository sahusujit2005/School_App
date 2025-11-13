import { useState } from "react";
import Card from "../../components/Card/Card";
import Header from "../../components/Header/Header";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./StudentDashboard.css";

const StudentAttendance = () => {
  const [activeTab, setActiveTab] = useState("attendance");

  // Mock data for student's attendance
  const attendanceData = [
    {
      id: 1,
      subject: "Mathematics",
      totalClasses: 30,
      attended: 28,
      percentage: 93.3,
    },
    {
      id: 2,
      subject: "Science",
      totalClasses: 28,
      attended: 25,
      percentage: 89.3,
    },
    {
      id: 3,
      subject: "English",
      totalClasses: 32,
      attended: 30,
      percentage: 93.8,
    },
    {
      id: 4,
      subject: "History",
      totalClasses: 25,
      attended: 22,
      percentage: 88.0,
    },
    {
      id: 5,
      subject: "Computer Science",
      totalClasses: 30,
      attended: 27,
      percentage: 90.0,
    },
  ];

  const overallAttendance = {
    totalClasses: 145,
    totalAttended: 132,
    percentage: 91.0,
  };

  const handleLogout = () => {
    console.log("Logout clicked");
  };

  const handleSidebarItemClick = (itemId) => {
    setActiveTab(itemId);
  };

  return (
    <div className="student-dashboard">
      <Header
        title="My Attendance"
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
          <div className="stats-cards">
            <div className="stat-card">
              <h3>Overall Attendance</h3>
              <p className="stat-value">{overallAttendance.percentage}%</p>
              <p>
                {overallAttendance.totalAttended}/
                {overallAttendance.totalClasses} Classes
              </p>
            </div>
          </div>

          <Card title="Subject-wise Attendance">
            <div className="attendance-list">
              {attendanceData.map((subject) => (
                <div key={subject.id} className="attendance-item">
                  <div className="subject-info">
                    <h4>{subject.subject}</h4>
                    <p>
                      {subject.attended}/{subject.totalClasses} Classes
                    </p>
                  </div>
                  <div className="attendance-progress">
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${subject.percentage}%` }}
                      ></div>
                    </div>
                    <span
                      className={`percentage ${
                        subject.percentage >= 90
                          ? "good"
                          : subject.percentage >= 75
                          ? "warning"
                          : "danger"
                      }`}
                    >
                      {subject.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentAttendance;
