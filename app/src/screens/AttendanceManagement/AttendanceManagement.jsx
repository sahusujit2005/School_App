import { useState } from "react";
import Card from "../../components/Card/Card";
import Modal from "../../components/Modal/Modal";
import "./AttendanceManagement.css";

const AttendanceManagement = () => {
  const [selectedClass, setSelectedClass] = useState("10A");
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [showTakeAttendance, setShowTakeAttendance] = useState(false);

  // Mock class data
  const classes = ["10A", "10B", "11A", "11B", "12A", "12B"];

  // Mock student data for selected class
  const students = [
    { id: 1, name: "John Doe", rollNo: 1, status: "present" },
    { id: 2, name: "Jane Smith", rollNo: 2, status: "absent" },
    { id: 3, name: "Robert Johnson", rollNo: 3, status: "present" },
    { id: 4, name: "Emily Davis", rollNo: 4, status: "late" },
    { id: 5, name: "Michael Wilson", rollNo: 5, status: "present" },
    { id: 6, name: "Sarah Brown", rollNo: 6, status: "absent" },
  ];

  const handleTakeAttendance = () => {
    setShowTakeAttendance(true);
  };

  const handleSaveAttendance = () => {
    // Save attendance logic
    console.log(
      "Attendance saved for class:",
      selectedClass,
      "on date:",
      selectedDate
    );
    setShowTakeAttendance(false);
  };

  const handleStatusChange = (studentId, status) => {
    // Update student status
    console.log("Status changed for student:", studentId, "to:", status);
  };

  // Mock attendance reports
  const attendanceReports = [
    { date: "2023-03-01", present: 25, absent: 5, late: 2 },
    { date: "2023-03-02", present: 28, absent: 2, late: 2 },
    { date: "2023-03-03", present: 24, absent: 6, late: 2 },
    { date: "2023-03-04", present: 27, absent: 3, late: 2 },
    { date: "2023-03-05", present: 26, absent: 4, late: 2 },
  ];

  return (
    <div className="attendance-management">
      <div className="management-header">
        <h1>Attendance Management</h1>
        <button className="primary-button" onClick={handleTakeAttendance}>
          Take Attendance
        </button>
      </div>

      <div className="filters">
        <div className="form-group">
          <label htmlFor="class">Class</label>
          <select
            id="class"
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="form-control"
          >
            {classes.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="form-control"
          />
        </div>
      </div>

      <div className="attendance-reports">
        <Card title="Attendance Summary">
          <div className="summary-stats">
            <div className="stat-card">
              <h3>Total Students</h3>
              <p className="stat-value">32</p>
            </div>

            <div className="stat-card">
              <h3>Present</h3>
              <p className="stat-value present">28</p>
            </div>

            <div className="stat-card">
              <h3>Absent</h3>
              <p className="stat-value absent">2</p>
            </div>

            <div className="stat-card">
              <h3>Late</h3>
              <p className="stat-value late">2</p>
            </div>
          </div>
        </Card>

        <Card title="Recent Attendance Reports">
          <div className="table-container">
            <table className="reports-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Present</th>
                  <th>Absent</th>
                  <th>Late</th>
                  <th>Attendance Rate</th>
                </tr>
              </thead>
              <tbody>
                {attendanceReports.map((report, index) => (
                  <tr key={index}>
                    <td>{report.date}</td>
                    <td>{report.present}</td>
                    <td>{report.absent}</td>
                    <td>{report.late}</td>
                    <td>
                      {Math.round(
                        (report.present /
                          (report.present + report.absent + report.late)) *
                          100
                      )}
                      %
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Take Attendance Modal */}
      <Modal
        isOpen={showTakeAttendance}
        onClose={() => setShowTakeAttendance(false)}
        title={`Take Attendance - Class ${selectedClass}`}
        size="large"
      >
        <div className="attendance-form">
          <div className="form-header">
            <h3>Date: {selectedDate}</h3>
            <h3>Class: {selectedClass}</h3>
          </div>

          <div className="table-container">
            <table className="attendance-table">
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>Name</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.rollNo}</td>
                    <td>{student.name}</td>
                    <td>
                      <div className="status-buttons">
                        <button
                          className={`status-button ${
                            student.status === "present" ? "active present" : ""
                          }`}
                          onClick={() =>
                            handleStatusChange(student.id, "present")
                          }
                        >
                          Present
                        </button>
                        <button
                          className={`status-button ${
                            student.status === "absent" ? "active absent" : ""
                          }`}
                          onClick={() =>
                            handleStatusChange(student.id, "absent")
                          }
                        >
                          Absent
                        </button>
                        <button
                          className={`status-button ${
                            student.status === "late" ? "active late" : ""
                          }`}
                          onClick={() => handleStatusChange(student.id, "late")}
                        >
                          Late
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="modal-actions">
            <button
              className="secondary-button"
              onClick={() => setShowTakeAttendance(false)}
            >
              Cancel
            </button>
            <button className="primary-button" onClick={handleSaveAttendance}>
              Save Attendance
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AttendanceManagement;
