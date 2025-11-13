import { useState } from "react";
import Card from "../../components/Card/Card";
import Header from "../../components/Header/Header";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./StudentDashboard.css";

const StudentTimetable = () => {
  const [activeTab, setActiveTab] = useState("timetable");
  const [selectedDay, setSelectedDay] = useState("Monday");

  // Mock timetable data
  const timetableData = {
    Monday: [
      {
        id: 1,
        time: "09:00 - 10:00",
        subject: "Mathematics",
        teacher: "Mr. Johnson",
        room: "Room 101",
      },
      {
        id: 2,
        time: "10:00 - 11:00",
        subject: "Science",
        teacher: "Mrs. Smith",
        room: "Lab 1",
      },
      {
        id: 3,
        time: "11:15 - 12:15",
        subject: "English",
        teacher: "Ms. Williams",
        room: "Room 105",
      },
      {
        id: 4,
        time: "12:15 - 01:15",
        subject: "Lunch Break",
        teacher: "",
        room: "Cafeteria",
      },
      {
        id: 5,
        time: "01:15 - 02:15",
        subject: "History",
        teacher: "Mr. Brown",
        room: "Room 103",
      },
      {
        id: 6,
        time: "02:30 - 03:30",
        subject: "Computer Science",
        teacher: "Dr. Davis",
        room: "Lab 2",
      },
    ],
    Tuesday: [
      {
        id: 1,
        time: "09:00 - 10:00",
        subject: "Science",
        teacher: "Mrs. Smith",
        room: "Lab 1",
      },
      {
        id: 2,
        time: "10:00 - 11:00",
        subject: "Mathematics",
        teacher: "Mr. Johnson",
        room: "Room 101",
      },
      {
        id: 3,
        time: "11:15 - 12:15",
        subject: "History",
        teacher: "Mr. Brown",
        room: "Room 103",
      },
      {
        id: 4,
        time: "12:15 - 01:15",
        subject: "Lunch Break",
        teacher: "",
        room: "Cafeteria",
      },
      {
        id: 5,
        time: "01:15 - 02:15",
        subject: "English",
        teacher: "Ms. Williams",
        room: "Room 105",
      },
      {
        id: 6,
        time: "02:30 - 03:30",
        subject: "Physical Education",
        teacher: "Coach Miller",
        room: "Gym",
      },
    ],
    Wednesday: [
      {
        id: 1,
        time: "09:00 - 10:00",
        subject: "English",
        teacher: "Ms. Williams",
        room: "Room 105",
      },
      {
        id: 2,
        time: "10:00 - 11:00",
        subject: "History",
        teacher: "Mr. Brown",
        room: "Room 103",
      },
      {
        id: 3,
        time: "11:15 - 12:15",
        subject: "Mathematics",
        teacher: "Mr. Johnson",
        room: "Room 101",
      },
      {
        id: 4,
        time: "12:15 - 01:15",
        subject: "Lunch Break",
        teacher: "",
        room: "Cafeteria",
      },
      {
        id: 5,
        time: "01:15 - 02:15",
        subject: "Computer Science",
        teacher: "Dr. Davis",
        room: "Lab 2",
      },
      {
        id: 6,
        time: "02:30 - 03:30",
        subject: "Science",
        teacher: "Mrs. Smith",
        room: "Lab 1",
      },
    ],
    Thursday: [
      {
        id: 1,
        time: "09:00 - 10:00",
        subject: "History",
        teacher: "Mr. Brown",
        room: "Room 103",
      },
      {
        id: 2,
        time: "10:00 - 11:00",
        subject: "English",
        teacher: "Ms. Williams",
        room: "Room 105",
      },
      {
        id: 3,
        time: "11:15 - 12:15",
        subject: "Computer Science",
        teacher: "Dr. Davis",
        room: "Lab 2",
      },
      {
        id: 4,
        time: "12:15 - 01:15",
        subject: "Lunch Break",
        teacher: "",
        room: "Cafeteria",
      },
      {
        id: 5,
        time: "01:15 - 02:15",
        subject: "Mathematics",
        teacher: "Mr. Johnson",
        room: "Room 101",
      },
      {
        id: 6,
        time: "02:30 - 03:30",
        subject: "Physical Education",
        teacher: "Coach Miller",
        room: "Gym",
      },
    ],
    Friday: [
      {
        id: 1,
        time: "09:00 - 10:00",
        subject: "Computer Science",
        teacher: "Dr. Davis",
        room: "Lab 2",
      },
      {
        id: 2,
        time: "10:00 - 11:00",
        subject: "Mathematics",
        teacher: "Mr. Johnson",
        room: "Room 101",
      },
      {
        id: 3,
        time: "11:15 - 12:15",
        subject: "Science",
        teacher: "Mrs. Smith",
        room: "Lab 1",
      },
      {
        id: 4,
        time: "12:15 - 01:15",
        subject: "Lunch Break",
        teacher: "",
        room: "Cafeteria",
      },
      {
        id: 5,
        time: "01:15 - 02:15",
        subject: "History",
        teacher: "Mr. Brown",
        room: "Room 103",
      },
      {
        id: 6,
        time: "02:30 - 03:30",
        subject: "English",
        teacher: "Ms. Williams",
        room: "Room 105",
      },
    ],
  };

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  const handleLogout = () => {
    console.log("Logout clicked");
  };

  const handleSidebarItemClick = (itemId) => {
    setActiveTab(itemId);
  };

  return (
    <div className="student-dashboard">
      <Header
        title="My Timetable"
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
          <Card title="Weekly Timetable">
            <div className="timetable-controls">
              <div className="day-selector">
                {days.map((day) => (
                  <button
                    key={day}
                    className={`day-button ${
                      selectedDay === day ? "active" : ""
                    }`}
                    onClick={() => setSelectedDay(day)}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            <div className="timetable">
              <h3>{selectedDay}'s Schedule</h3>
              <div className="timetable-list">
                {timetableData[selectedDay].map((period) => (
                  <div
                    key={period.id}
                    className={`period-item ${
                      period.subject === "Lunch Break" ? "break" : ""
                    }`}
                  >
                    <div className="period-time">{period.time}</div>
                    <div className="period-details">
                      <h4>{period.subject}</h4>
                      {period.teacher && <p>Teacher: {period.teacher}</p>}
                      {period.room && <p>Room: {period.room}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentTimetable;
