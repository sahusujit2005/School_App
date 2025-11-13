import { useState } from "react";
import Card from "../../components/Card/Card";
import Header from "../../components/Header/Header";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./StudentDashboard.css";

const StudentHomework = () => {
  const [activeTab, setActiveTab] = useState("homework");

  // Mock data for student's homework
  const homeworkData = [
    {
      id: 1,
      subject: "Mathematics",
      title: "Algebra Exercises",
      description: "Complete exercises 1-20 on page 45 of the textbook",
      assignedDate: "2023-03-01",
      dueDate: "2023-03-15",
      status: "pending",
      priority: "high",
    },
    {
      id: 2,
      subject: "Science",
      title: "Lab Report",
      description: "Write a report on the photosynthesis experiment",
      assignedDate: "2023-03-02",
      dueDate: "2023-03-18",
      status: "completed",
      priority: "medium",
    },
    {
      id: 3,
      subject: "English",
      title: "Essay Writing",
      description: "Write a 500-word essay on 'My Future Goals'",
      assignedDate: "2023-03-03",
      dueDate: "2023-03-20",
      status: "pending",
      priority: "medium",
    },
    {
      id: 4,
      subject: "History",
      title: "Research Project",
      description: "Research and present on the causes of World War I",
      assignedDate: "2023-03-05",
      dueDate: "2023-03-25",
      status: "pending",
      priority: "low",
    },
  ];

  const handleLogout = () => {
    console.log("Logout clicked");
  };

  const handleSidebarItemClick = (itemId) => {
    setActiveTab(itemId);
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "completed":
        return "status-completed";
      case "pending":
        return "status-pending";
      default:
        return "";
    }
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case "high":
        return "priority-high";
      case "medium":
        return "priority-medium";
      case "low":
        return "priority-low";
      default:
        return "";
    }
  };

  return (
    <div className="student-dashboard">
      <Header
        title="My Homework"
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
          <Card title="Homework Assignments">
            <div className="homework-list">
              {homeworkData.map((assignment) => (
                <div key={assignment.id} className="homework-item">
                  <div className="homework-header">
                    <h3>{assignment.title}</h3>
                    <div className="homework-meta">
                      <span
                        className={`priority-badge ${getPriorityClass(
                          assignment.priority
                        )}`}
                      >
                        {assignment.priority}
                      </span>
                      <span
                        className={`status-badge ${getStatusClass(
                          assignment.status
                        )}`}
                      >
                        {assignment.status}
                      </span>
                    </div>
                  </div>
                  <p className="subject">{assignment.subject}</p>
                  <p className="description">{assignment.description}</p>
                  <div className="homework-dates">
                    <p>Assigned: {assignment.assignedDate}</p>
                    <p>Due: {assignment.dueDate}</p>
                  </div>
                  <div className="homework-actions">
                    {assignment.status === "pending" && (
                      <button className="btn-primary">Mark as Completed</button>
                    )}
                    <button className="btn-secondary">View Details</button>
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

export default StudentHomework;
