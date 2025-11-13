import { useState } from "react";
import Card from "../../components/Card/Card";
import Modal from "../../components/Modal/Modal";
import "./HomeworkManagement.css";

const HomeworkManagement = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedHomework, setSelectedHomework] = useState(null);

  // Mock homework data
  const [homework, setHomework] = useState([
    {
      id: 1,
      subject: "Mathematics",
      title: "Algebra Exercises",
      description: "Complete exercises 1-20 on page 45",
      class: "10A",
      dueDate: "2023-03-15",
      assignedDate: "2023-03-01",
    },
    {
      id: 2,
      subject: "Science",
      title: "Lab Report",
      description: "Write a report on the photosynthesis experiment",
      class: "10B",
      dueDate: "2023-03-18",
      assignedDate: "2023-03-02",
    },
    {
      id: 3,
      subject: "English",
      title: "Essay Writing",
      description: 'Write a 500-word essay on "My Future Goals"',
      class: "11A",
      dueDate: "2023-03-20",
      assignedDate: "2023-03-03",
    },
  ]);

  const [formData, setFormData] = useState({
    subject: "",
    title: "",
    description: "",
    class: "",
    dueDate: "",
  });

  const handleAddHomework = () => {
    setFormData({
      subject: "",
      title: "",
      description: "",
      class: "",
      dueDate: "",
    });
    setSelectedHomework(null);
    setShowAddModal(true);
  };

  const handleEditHomework = (hw) => {
    setFormData({
      subject: hw.subject,
      title: hw.title,
      description: hw.description,
      class: hw.class,
      dueDate: hw.dueDate,
    });
    setSelectedHomework(hw);
    setShowEditModal(true);
  };

  const handleDeleteHomework = (hw) => {
    setSelectedHomework(hw);
    setShowDeleteModal(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSaveHomework = () => {
    if (selectedHomework) {
      // Edit existing homework
      setHomework(
        homework.map((hw) =>
          hw.id === selectedHomework.id ? { ...hw, ...formData } : hw
        )
      );
    } else {
      // Add new homework
      const newHomework = {
        id: Date.now(),
        ...formData,
        assignedDate: new Date().toISOString().split("T")[0],
      };
      setHomework([...homework, newHomework]);
    }

    setShowAddModal(false);
    setShowEditModal(false);
  };

  const handleConfirmDelete = () => {
    setHomework(homework.filter((hw) => hw.id !== selectedHomework.id));
    setShowDeleteModal(false);
    setSelectedHomework(null);
  };

  return (
    <div className="homework-management">
      <div className="management-header">
        <h1>Homework Management</h1>
        <button className="primary-button" onClick={handleAddHomework}>
          Add Homework
        </button>
      </div>

      <Card>
        <div className="table-container">
          <table className="homework-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Title</th>
                <th>Class</th>
                <th>Assigned Date</th>
                <th>Due Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {homework.map((hw) => (
                <tr key={hw.id}>
                  <td>{hw.subject}</td>
                  <td>{hw.title}</td>
                  <td>{hw.class}</td>
                  <td>{hw.assignedDate}</td>
                  <td>{hw.dueDate}</td>
                  <td>
                    <button
                      className="action-button edit"
                      onClick={() => handleEditHomework(hw)}
                    >
                      Edit
                    </button>
                    <button
                      className="action-button delete"
                      onClick={() => handleDeleteHomework(hw)}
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

      {/* Add/Edit Homework Modal */}
      <Modal
        isOpen={showAddModal || showEditModal}
        onClose={() => {
          setShowAddModal(false);
          setShowEditModal(false);
        }}
        title={selectedHomework ? "Edit Homework" : "Add Homework"}
        size="large"
      >
        <div className="modal-form">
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
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleFormChange}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleFormChange}
              className="form-control"
              rows="4"
            />
          </div>

          <div className="form-row">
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
              <label htmlFor="dueDate">Due Date</label>
              <input
                type="date"
                id="dueDate"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleFormChange}
                className="form-control"
              />
            </div>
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
            <button className="primary-button" onClick={handleSaveHomework}>
              {selectedHomework ? "Update" : "Add"}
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
            Are you sure you want to delete the homework{" "}
            <strong>"{selectedHomework?.title}"</strong>?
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

export default HomeworkManagement;
