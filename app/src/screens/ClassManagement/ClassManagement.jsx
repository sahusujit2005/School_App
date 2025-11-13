import { useState } from "react";
import Card from "../../components/Card/Card";
import Modal from "../../components/Modal/Modal";
import "./ClassManagement.css";

const ClassManagement = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);

  // Mock class data
  const [classes, setClasses] = useState([
    {
      id: 1,
      name: "10A",
      strength: 32,
      teacher: "Dr. Smith",
      subject: "Mathematics",
    },
    {
      id: 2,
      name: "10B",
      strength: 28,
      teacher: "Ms. Johnson",
      subject: "Science",
    },
    {
      id: 3,
      name: "11A",
      strength: 30,
      teacher: "Mr. Williams",
      subject: "English",
    },
    {
      id: 4,
      name: "11B",
      strength: 25,
      teacher: "Mrs. Brown",
      subject: "History",
    },
  ]);

  // Mock teacher data for assignment
  const [teachers] = useState([
    { id: 1, name: "Dr. Smith", subject: "Mathematics" },
    { id: 2, name: "Ms. Johnson", subject: "Science" },
    { id: 3, name: "Mr. Williams", subject: "English" },
    { id: 4, name: "Mrs. Brown", subject: "History" },
    { id: 5, name: "Mr. Davis", subject: "Physics" },
  ]);

  const [classData, setClassData] = useState({
    name: "",
    teacherId: "",
    subject: "",
  });

  const handleAddClass = () => {
    setClassData({
      name: "",
      teacherId: "",
      subject: "",
    });
    setSelectedClass(null);
    setShowAddModal(true);
  };

  const handleEditClass = (cls) => {
    setClassData({
      name: cls.name,
      teacherId: teachers.find((t) => t.name === cls.teacher)?.id || "",
      subject: cls.subject,
    });
    setSelectedClass(cls);
    setShowEditModal(true);
  };

  const handleDeleteClass = (cls) => {
    setSelectedClass(cls);
    setShowDeleteModal(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setClassData({
      ...classData,
      [name]: value,
    });
  };

  const handleSaveClass = () => {
    if (selectedClass) {
      // Edit existing class
      const teacher = teachers.find(
        (t) => t.id === parseInt(classData.teacherId)
      );
      setClasses(
        classes.map((cls) =>
          cls.id === selectedClass.id
            ? {
                ...cls,
                name: classData.name,
                teacher: teacher?.name || cls.teacher,
                subject: classData.subject,
              }
            : cls
        )
      );
    } else {
      // Add new class
      const teacher = teachers.find(
        (t) => t.id === parseInt(classData.teacherId)
      );
      const newClass = {
        id: Date.now(),
        name: classData.name,
        strength: 0,
        teacher: teacher?.name || "",
        subject: classData.subject,
      };
      setClasses([...classes, newClass]);
    }

    setShowAddModal(false);
    setShowEditModal(false);
  };

  const handleConfirmDelete = () => {
    setClasses(classes.filter((cls) => cls.id !== selectedClass.id));
    setShowDeleteModal(false);
    setSelectedClass(null);
  };

  return (
    <div className="class-management">
      <div className="management-header">
        <h1>Class Management</h1>
        <button className="primary-button" onClick={handleAddClass}>
          Add Class
        </button>
      </div>

      <Card>
        <div className="table-container">
          <table className="classes-table">
            <thead>
              <tr>
                <th>Class Name</th>
                <th>Strength</th>
                <th>Teacher</th>
                <th>Subject</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {classes.map((cls) => (
                <tr key={cls.id}>
                  <td>{cls.name}</td>
                  <td>{cls.strength}</td>
                  <td>{cls.teacher}</td>
                  <td>{cls.subject}</td>
                  <td>
                    <button
                      className="action-button edit"
                      onClick={() => handleEditClass(cls)}
                    >
                      Edit
                    </button>
                    <button
                      className="action-button delete"
                      onClick={() => handleDeleteClass(cls)}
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

      {/* Add/Edit Class Modal */}
      <Modal
        isOpen={showAddModal || showEditModal}
        onClose={() => {
          setShowAddModal(false);
          setShowEditModal(false);
        }}
        title={selectedClass ? "Edit Class" : "Add Class"}
      >
        <div className="modal-form">
          <div className="form-group">
            <label htmlFor="name">Class Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={classData.name}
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
              value={classData.subject}
              onChange={handleFormChange}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="teacherId">Teacher</label>
            <select
              id="teacherId"
              name="teacherId"
              value={classData.teacherId}
              onChange={handleFormChange}
              className="form-control"
            >
              <option value="">Select Teacher</option>
              {teachers.map((teacher) => (
                <option key={teacher.id} value={teacher.id}>
                  {teacher.name} ({teacher.subject})
                </option>
              ))}
            </select>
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
            <button className="primary-button" onClick={handleSaveClass}>
              {selectedClass ? "Update" : "Add"}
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
            Are you sure you want to delete the class{" "}
            <strong>"{selectedClass?.name}"</strong>?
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

export default ClassManagement;
