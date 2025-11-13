import { useState } from "react";
import Card from "../../components/Card/Card";
import Header from "../../components/Header/Header";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./StudentDashboard.css";

const StudentSubjects = () => {
  const [activeTab, setActiveTab] = useState("subjects");

  // Mock data for student's subjects
  const mySubjects = [
    {
      id: 1,
      name: "Mathematics",
      code: "MATH101",
      teacher: "Mr. Johnson",
      credits: 4,
    },
    {
      id: 2,
      name: "Science",
      code: "SCI101",
      teacher: "Mrs. Smith",
      credits: 4,
    },
    {
      id: 3,
      name: "English",
      code: "ENG101",
      teacher: "Ms. Williams",
      credits: 3,
    },
    {
      id: 4,
      name: "History",
      code: "HIST101",
      teacher: "Mr. Brown",
      credits: 3,
    },
    {
      id: 5,
      name: "Computer Science",
      code: "CS101",
      teacher: "Dr. Davis",
      credits: 4,
    },
  ];

  const handleLogout = () => {
    console.log("Logout clicked");
  };

  const handleSidebarItemClick = (itemId) => {
    setActiveTab(itemId);
  };

  return (
    <div className="student-dashboard">
      <Header
        title="My Subjects"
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
          <Card title="My Subjects">
            <div className="subjects-grid">
              {mySubjects.map((subject) => (
                <div key={subject.id} className="subject-card">
                  <h3>{subject.name}</h3>
                  <p className="subject-code">Code: {subject.code}</p>
                  <p className="teacher">Teacher: {subject.teacher}</p>
                  <p className="credits">Credits: {subject.credits}</p>
                  <div className="subject-actions">
                    <button className="btn-primary">View Details</button>
                    <button className="btn-secondary">Resources</button>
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

export default StudentSubjects;
