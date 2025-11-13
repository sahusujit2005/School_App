import { useState } from "react";
import Card from "../../components/Card/Card";
import Modal from "../../components/Modal/Modal";
import "./ExamsMarks.css";

const ExamsMarks = () => {
  const [showScheduleExamModal, setShowScheduleExamModal] = useState(false);
  const [showEnterMarksModal, setShowEnterMarksModal] = useState(false);
  const [showViewReportModal, setShowViewReportModal] = useState(false);
  const [selectedExam, setSelectedExam] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Mock exam data
  const [exams] = useState([
    {
      id: 1,
      name: "Mid-Term Exam",
      subject: "Mathematics",
      class: "10A",
      date: "2023-03-15",
      maxMarks: 100,
    },
    {
      id: 2,
      name: "Final Exam",
      subject: "Science",
      class: "10B",
      date: "2023-03-20",
      maxMarks: 100,
    },
    {
      id: 3,
      name: "Unit Test",
      subject: "English",
      class: "11A",
      date: "2023-03-25",
      maxMarks: 50,
    },
  ]);

  // Mock student marks data
  const [studentMarks] = useState([
    {
      id: 1,
      studentId: 1,
      studentName: "John Doe",
      examId: 1,
      marks: 85,
      grade: "A",
    },
    {
      id: 2,
      studentId: 2,
      studentName: "Jane Smith",
      examId: 1,
      marks: 92,
      grade: "A+",
    },
    {
      id: 3,
      studentId: 3,
      studentName: "Robert Johnson",
      examId: 1,
      marks: 78,
      grade: "B+",
    },
    {
      id: 4,
      studentId: 4,
      studentName: "Emily Davis",
      examId: 1,
      marks: 88,
      grade: "A",
    },
  ]);

  const [examData, setExamData] = useState({
    name: "",
    subject: "",
    class: "",
    date: "",
    maxMarks: "",
  });

  const [marksData, setMarksData] = useState({
    studentId: "",
    marks: "",
    examId: "",
  });

  const handleScheduleExam = () => {
    setExamData({
      name: "",
      subject: "",
      class: "",
      date: "",
      maxMarks: "",
    });
    setShowScheduleExamModal(true);
  };

  const handleEnterMarks = (exam) => {
    setSelectedExam(exam);
    setMarksData({
      studentId: "",
      marks: "",
      examId: exam.id,
    });
    setShowEnterMarksModal(true);
  };

  const handleViewReport = (exam) => {
    setSelectedExam(exam);
    setShowViewReportModal(true);
  };

  const handleExamFormChange = (e) => {
    const { name, value } = e.target;
    setExamData({
      ...examData,
      [name]: value,
    });
  };

  const handleMarksFormChange = (e) => {
    const { name, value } = e.target;
    setMarksData({
      ...marksData,
      [name]: value,
    });
  };

  const handleSaveExam = () => {
    // Save exam logic
    console.log("Exam scheduled:", examData);
    setShowScheduleExamModal(false);
  };

  const handleSaveMarks = () => {
    // Save marks logic
    console.log("Marks entered:", marksData);
    setShowEnterMarksModal(false);
  };

  const calculatePercentage = (marks, maxMarks) => {
    return Math.round((marks / maxMarks) * 100);
  };

  const calculateGrade = (percentage) => {
    if (percentage >= 90) return "A+";
    if (percentage >= 80) return "A";
    if (percentage >= 70) return "B+";
    if (percentage >= 60) return "B";
    if (percentage >= 50) return "C";
    return "F";
  };

  return (
    <div className="exams-marks">
      <div className="management-header">
        <h1>Exams & Marks Management</h1>
        <button className="primary-button" onClick={handleScheduleExam}>
          Schedule Exam
        </button>
      </div>

      <div className="exams-content">
        <Card title="Scheduled Exams">
          <div className="table-container">
            <table className="exams-table">
              <thead>
                <tr>
                  <th>Exam Name</th>
                  <th>Subject</th>
                  <th>Class</th>
                  <th>Date</th>
                  <th>Max Marks</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {exams.map((exam) => (
                  <tr key={exam.id}>
                    <td>{exam.name}</td>
                    <td>{exam.subject}</td>
                    <td>{exam.class}</td>
                    <td>{exam.date}</td>
                    <td>{exam.maxMarks}</td>
                    <td>
                      <button
                        className="action-button edit"
                        onClick={() => handleEnterMarks(exam)}
                      >
                        Enter Marks
                      </button>
                      <button
                        className="action-button view"
                        onClick={() => handleViewReport(exam)}
                      >
                        View Report
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Recent Marks Entry">
          <div className="table-container">
            <table className="marks-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Exam</th>
                  <th>Marks</th>
                  <th>Percentage</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                {studentMarks.map((mark) => {
                  const exam = exams.find((e) => e.id === mark.examId);
                  return (
                    <tr key={mark.id}>
                      <td>{mark.studentName}</td>
                      <td>{exam?.name}</td>
                      <td>
                        {mark.marks}/{exam?.maxMarks}
                      </td>
                      <td>
                        {calculatePercentage(mark.marks, exam?.maxMarks)}%
                      </td>
                      <td>{mark.grade}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Schedule Exam Modal */}
      <Modal
        isOpen={showScheduleExamModal}
        onClose={() => setShowScheduleExamModal(false)}
        title="Schedule New Exam"
      >
        <div className="modal-form">
          <div className="form-group">
            <label htmlFor="name">Exam Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={examData.name}
              onChange={handleExamFormChange}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={examData.subject}
              onChange={handleExamFormChange}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="class">Class</label>
            <input
              type="text"
              id="class"
              name="class"
              value={examData.class}
              onChange={handleExamFormChange}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={examData.date}
              onChange={handleExamFormChange}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="maxMarks">Maximum Marks</label>
            <input
              type="number"
              id="maxMarks"
              name="maxMarks"
              value={examData.maxMarks}
              onChange={handleExamFormChange}
              className="form-control"
            />
          </div>

          <div className="modal-actions">
            <button
              className="secondary-button"
              onClick={() => setShowScheduleExamModal(false)}
            >
              Cancel
            </button>
            <button className="primary-button" onClick={handleSaveExam}>
              Schedule Exam
            </button>
          </div>
        </div>
      </Modal>

      {/* Enter Marks Modal */}
      <Modal
        isOpen={showEnterMarksModal}
        onClose={() => setShowEnterMarksModal(false)}
        title={`Enter Marks - ${selectedExam?.name}`}
        size="large"
      >
        <div className="modal-form">
          <div className="form-header">
            <h3>Subject: {selectedExam?.subject}</h3>
            <h3>Class: {selectedExam?.class}</h3>
            <h3>Date: {selectedExam?.date}</h3>
          </div>

          <div className="table-container">
            <table className="marks-entry-table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Marks</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                {/* Mock student list for the selected class */}
                <tr>
                  <td>John Doe</td>
                  <td>
                    <input
                      type="number"
                      name="marks"
                      value={marksData.marks}
                      onChange={handleMarksFormChange}
                      className="form-control"
                      max={selectedExam?.maxMarks}
                    />
                  </td>
                  <td>
                    {calculateGrade(
                      calculatePercentage(
                        marksData.marks,
                        selectedExam?.maxMarks
                      )
                    )}
                  </td>
                </tr>
                <tr>
                  <td>Jane Smith</td>
                  <td>
                    <input
                      type="number"
                      name="marks"
                      value={marksData.marks}
                      onChange={handleMarksFormChange}
                      className="form-control"
                      max={selectedExam?.maxMarks}
                    />
                  </td>
                  <td>
                    {calculateGrade(
                      calculatePercentage(
                        marksData.marks,
                        selectedExam?.maxMarks
                      )
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="modal-actions">
            <button
              className="secondary-button"
              onClick={() => setShowEnterMarksModal(false)}
            >
              Cancel
            </button>
            <button className="primary-button" onClick={handleSaveMarks}>
              Save Marks
            </button>
          </div>
        </div>
      </Modal>

      {/* View Report Modal */}
      <Modal
        isOpen={showViewReportModal}
        onClose={() => setShowViewReportModal(false)}
        title={`Exam Report - ${selectedExam?.name}`}
        size="large"
      >
        <div className="report-content">
          <div className="report-header">
            <h3>Subject: {selectedExam?.subject}</h3>
            <h3>Class: {selectedExam?.class}</h3>
            <h3>Date: {selectedExam?.date}</h3>
          </div>

          <div className="report-stats">
            <div className="stat-card">
              <h4>Total Students</h4>
              <p className="stat-value">25</p>
            </div>
            <div className="stat-card">
              <h4>Average Marks</h4>
              <p className="stat-value">78.5</p>
            </div>
            <div className="stat-card">
              <h4>Highest Marks</h4>
              <p className="stat-value">95</p>
            </div>
            <div className="stat-card">
              <h4>Lowest Marks</h4>
              <p className="stat-value">42</p>
            </div>
          </div>

          <div className="table-container">
            <table className="report-table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Marks</th>
                  <th>Percentage</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                {studentMarks
                  .filter((mark) => mark.examId === selectedExam?.id)
                  .map((mark) => {
                    const exam = exams.find((e) => e.id === mark.examId);
                    const percentage = calculatePercentage(
                      mark.marks,
                      exam?.maxMarks
                    );
                    return (
                      <tr key={mark.id}>
                        <td>{mark.studentName}</td>
                        <td>
                          {mark.marks}/{exam?.maxMarks}
                        </td>
                        <td>{percentage}%</td>
                        <td>{mark.grade}</td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>

          <div className="modal-actions">
            <button
              className="secondary-button"
              onClick={() => setShowViewReportModal(false)}
            >
              Close
            </button>
            <button className="primary-button">Download Report</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ExamsMarks;
