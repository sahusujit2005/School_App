import { useState } from "react";
import Card from "../../components/Card/Card";
import Modal from "../../components/Modal/Modal";
import "./StudentManagement.css";

const StudentManagement = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Mock student data
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      class: "10A",
      contact: "+1234567890",
      attendance: 95,
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      class: "10B",
      contact: "+1234567891",
      attendance: 87,
    },
    {
      id: 3,
      name: "Robert Johnson",
      email: "robert@example.com",
      class: "11A",
      contact: "+1234567892",
      attendance: 92,
    },
    {
      id: 4,
      name: "Emily Davis",
      email: "emily@example.com",
      class: "9A",
      contact: "+1234567893",
      attendance: 88,
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    class: "",
    contact: "",
  });

  const handleAddStudent = () => {
    setFormData({
      name: "",
      email: "",
      class: "",
      contact: "",
    });
    setSelectedStudent(null);
    setShowAddModal(true);
  };

  const handleEditStudent = (student) => {
    setFormData({
      name: student.name,
      email: student.email,
      class: student.class,
      contact: student.contact,
    });
    setSelectedStudent(student);
    setShowEditModal(true);
  };

  const handleDeleteStudent = (student) => {
    setSelectedStudent(student);
    setShowDeleteModal(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSaveStudent = () => {
    if (selectedStudent) {
      // Edit existing student
      setStudents(
        students.map((student) =>
          student.id === selectedStudent.id
            ? { ...student, ...formData }
            : student
        )
      );
    } else {
      // Add new student
      const newStudent = {
        id: Date.now(),
        ...formData,
        attendance: 0,
      };
      setStudents([...students, newStudent]);
    }

    setShowAddModal(false);
    setShowEditModal(false);
  };

  const handleConfirmDelete = () => {
    setStudents(
      students.filter((student) => student.id !== selectedStudent.id)
    );
    setShowDeleteModal(false);
    setSelectedStudent(null);
  };

  const handleImportStudents = () => {
    // Import logic would go here
    alert("Import functionality would be implemented here");
  };

  return (
    <div className="student-management">
      <div className="management-header">
        <h1>Student Management</h1>
        <div className="header-actions">
          <button className="primary-button" onClick={handleImportStudents}>
            Import from Excel
          </button>
          <button className="primary-button" onClick={handleAddStudent}>
            Add Student
          </button>
        </div>
      </div>

      <Card>
        <div className="table-container">
          <table className="students-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Class</th>
                <th>Contact</th>
                <th>Attendance</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.class}</td>
                  <td>{student.contact}</td>
                  <td>{student.attendance}%</td>
                  <td>
                    <button
                      className="action-button edit"
                      onClick={() => handleEditStudent(student)}
                    >
                      Edit
                    </button>
                    <button
                      className="action-button delete"
                      onClick={() => handleDeleteStudent(student)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add/Edit Student Modal */}
      <Modal
        isOpen={showAddModal || showEditModal}
        onClose={() => {
          setShowAddModal(false);
          setShowEditModal(false);
        }}
        title={selectedStudent ? "Edit Student" : "Add Student"}
      >
        <div className="modal-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleFormChange}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleFormChange}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="class">Class</label>
            <input
              type="text"
              id="class"
              name="class"
              value={formData.class}
              onChange={handleFormChange}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact">Contact</label>
            <input
              type="text"
              id="contact"
              name="contact"
              value={formData.contact}
              onChange={handleFormChange}
              className="form-control"
            />
          </div>

          <div className="modal-actions">
            <button
              className="secondary-button"
              onClick={() => {
                setShowAddModal(false);
                setShowEditModal(false);
              }}
            >
              Cancel
            </button>
            <button className="primary-button" onClick={handleSaveStudent}>
              {selectedStudent ? "Update" : "Add"}
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Confirm Delete"
      >
        <div className="delete-confirmation">
          <p>
            Are you sure you want to delete{" "}
            <strong>{selectedStudent?.name}</strong>?
          </p>
          <p>This action cannot be undone.</p>
          <div className="modal-actions">
            <button
              className="secondary-button"
              onClick={() => setShowDeleteModal(false)}
            >
              Cancel
            </button>
            <button className="delete-button" onClick={handleConfirmDelete}>
              Delete
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default StudentManagement;
