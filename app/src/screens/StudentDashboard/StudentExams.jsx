import { useState } from "react";
import Card from "../../components/Card/Card";
import Header from "../../components/Header/Header";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./StudentDashboard.css";

const StudentExams = () => {
  const [activeTab, setActiveTab] = useState("exams");

  // Mock data for student's exams
  const upcomingExams = [
    {
      id: 1,
      subject: "Mathematics",
      examName: "Mid-Term Exam",
      date: "2023-03-15",
      time: "09:00 AM - 11:00 AM",
      venue: "Room 101",
      syllabus: "Algebra, Geometry, Trigonometry",
    },
    {
      id: 2,
      subject: "Science",
      examName: "Practical Exam",
      date: "2023-03-18",
      time: "02:00 PM - 04:00 PM",
      venue: "Lab 2",
      syllabus: "Physics Experiments",
    },
    {
      id: 3,
      subject: "English",
      examName: "Literature Exam",
      date: "2023-03-22",
      time: "10:00 AM - 12:00 PM",
      venue: "Room 105",
      syllabus: "Poetry, Prose, Grammar",
    },
  ];

  // Mock data for exam results
  const examResults = [
    {
      id: 1,
      subject: "Mathematics",
      examName: "Unit Test 1",
      date: "2023-02-15",
      marks: 85,
      maxMarks: 100,
      grade: "A",
      percentage: 85,
    },
    {
      id: 2,
      subject: "Science",
      examName: "Unit Test 1",
      date: "2023-02-18",
      marks: 92,
      maxMarks: 100,
      grade: "A+",
      percentage: 92,
    },
    {
      id: 3,
      subject: "English",
      examName: "Unit Test 1",
      date: "2023-02-20",
      marks: 78,
      maxMarks: 100,
      grade: "B+",
      percentage: 78,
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
        title="My Exams"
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
          <Card title="Upcoming Exams">
            <div className="exams-list">
              {upcomingExams.map((exam) => (
                <div key={exam.id} className="exam-item">
                  <div className="exam-header">
                    <h3>{exam.examName}</h3>
                    <p className="subject">{exam.subject}</p>
                  </div>
                  <div className="exam-details">
                    <p>
                      <strong>Date:</strong> {exam.date}
                    </p>
                    <p>
                      <strong>Time:</strong> {exam.time}
                    </p>
                    <p>
                      <strong>Venue:</strong> {exam.venue}
                    </p>
                    <p>
                      <strong>Syllabus:</strong> {exam.syllabus}
                    </p>
                  </div>
                  <div className="exam-actions">
                    <button className="btn-primary">View Syllabus</button>
                    <button className="btn-secondary">Set Reminder</button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Previous Exam Results">
            <div className="results-list">
              {examResults.map((result) => (
                <div key={result.id} className="result-item">
                  <div className="result-header">
                    <h3>{result.examName}</h3>
                    <p className="subject">{result.subject}</p>
                  </div>
                  <div className="result-details">
                    <p>
                      <strong>Date:</strong> {result.date}
                    </p>
                    <p>
                      <strong>Marks:</strong> {result.marks}/{result.maxMarks}
                    </p>
                    <p>
                      <strong>Percentage:</strong> {result.percentage}%
                    </p>
                    <p>
                      <strong>Grade:</strong>{" "}
                      <span className={`grade ${result.grade}`}>
                        {result.grade}
                      </span>
                    </p>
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

export default StudentExams;
