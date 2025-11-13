import { useState } from "react";
import Card from "../../components/Card/Card";
import Modal from "../../components/Modal/Modal";
import "./TeacherManagement.css";

const TeacherManagement = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  // Mock teacher data
  const [teachers, setTeachers] = useState([
    {
      id: 1,
      name: "Dr. Smith",
      email: "smith@school.com",
      subject: "Mathematics",
      classes: ["10A", "11B"],
      contact: "+1234567890",
    },
    {
      id: 2,
      name: "Ms. Johnson",
      email: "johnson@school.com",
      subject: "Science",
      classes: ["9A", "10B"],
      contact: "+1234567891",
    },
    {
      id: 3,
      name: "Mr. Williams",
      email: "williams@school.com",
      subject: "English",
      classes: ["11A", "12B"],
      contact: "+1234567892",
    },
    {
      id: 4,
      name: "Mrs. Brown",
      email: "brown@school.com",
      subject: "History",
      classes: ["9B", "10A"],
      contact: "+1234567893",
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    classes: "",
    contact: "",
  });

  const handleAddTeacher = () => {
    setFormData({
      name: "",
      email: "",
      subject: "",
      classes: "",
      contact: "",
    });
    setSelectedTeacher(null);
    setShowAddModal(true);
  };

  const handleEditTeacher = (teacher) => {
    setFormData({
      name: teacher.name,
      email: teacher.email,
      subject: teacher.subject,
      classes: teacher.classes.join(", "),
      contact: teacher.contact,
    });
    setSelectedTeacher(teacher);
    setShowEditModal(true);
  };

  const handleDeleteTeacher = (teacher) => {
    setSelectedTeacher(teacher);
    setShowDeleteModal(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSaveTeacher = () => {
    if (selectedTeacher) {
      // Edit existing teacher
      setTeachers(
        teachers.map((teacher) =>
          teacher.id === selectedTeacher.id
            ? {
                ...teacher,
                ...formData,
                classes: formData.classes.split(",").map((c) => c.trim()),
              }
            : teacher
        )
      );
    } else {
      // Add new teacher
      const newTeacher = {
        id: Date.now(),
        ...formData,
        classes: formData.classes.split(",").map((c) => c.trim()),
      };
      setTeachers([...teachers, newTeacher]);
    }

    setShowAddModal(false);
    setShowEditModal(false);
  };

  const handleConfirmDelete = () => {
    setTeachers(
      teachers.filter((teacher) => teacher.id !== selectedTeacher.id)
    );
    setShowDeleteModal(false);
    setSelectedTeacher(null);
  };

  return (
    <div className="teacher-management">
      <div className="management-header">
        <h1>Teacher Management</h1>
        <button className="primary-button" onClick={handleAddTeacher}>
          Add Teacher
        </button>
      </div>

      <Card>
        <div className="table-container">
          <table className="teachers-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Subject</th>
                <th>Classes</th>
                <th>Contact</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map((teacher) => (
                <tr key={teacher.id}>
                  <td>{teacher.name}</td>
                  <td>{teacher.email}</td>
                  <td>{teacher.subject}</td>
                  <td>{teacher.classes.join(", ")}</td>
                  <td>{teacher.contact}</td>
                  <td>
                    <button
                      className="action-button edit"
                      onClick={() => handleEditTeacher(teacher)}
                    >
                      Edit
                    </button>
                    <button
                      className="action-button delete"
                      onClick={() => handleDeleteTeacher(teacher)}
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

      {/* Add/Edit Teacher Modal */}
      <Modal
        isOpen={showAddModal || showEditModal}
        onClose={() => {
          setShowAddModal(false);
          setShowEditModal(false);
        }}
        title={selectedTeacher ? "Edit Teacher" : "Add Teacher"}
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
            <label htmlFor="subject">Subject</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleFormChange}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="classes">Classes (comma separated)</label>
            <input
              type="text"
              id="classes"
              name="classes"
              value={formData.classes}
              onChange={handleFormChange}
              className="form-control"
              placeholder="e.g., 10A, 11B, 12C"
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
            <button className="primary-button" onClick={handleSaveTeacher}>
              {selectedTeacher ? "Update" : "Add"}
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
            <strong>{selectedTeacher?.name}</strong>?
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

export default TeacherManagement;
