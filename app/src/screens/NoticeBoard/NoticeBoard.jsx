import { useState } from "react";
import Card from "../../components/Card/Card";
import Modal from "../../components/Modal/Modal";
import "./NoticeBoard.css";

const NoticeBoard = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState(null);

  // Mock notice data
  const [notices, setNotices] = useState([
    {
      id: 1,
      title: "School Holiday Announcement",
      content:
        "The school will be closed on March 15th for the annual sports day event. All students are requested to participate.",
      author: "Admin",
      date: "2023-03-01",
      priority: "high",
    },
    {
      id: 2,
      title: "Parent-Teacher Meeting",
      content:
        "Parent-teacher meetings will be held on March 10th from 3:00 PM to 5:00 PM in the respective class rooms.",
      author: "Principal",
      date: "2023-03-02",
      priority: "medium",
    },
    {
      id: 3,
      title: "Exam Schedule",
      content:
        "The mid-term exams will be conducted from March 15th to March 25th. Timetable has been distributed to all classes.",
      author: "Exam Department",
      date: "2023-03-03",
      priority: "high",
    },
  ]);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    priority: "medium",
  });

  const handleAddNotice = () => {
    setFormData({
      title: "",
      content: "",
      priority: "medium",
    });
    setSelectedNotice(null);
    setShowAddModal(true);
  };

  const handleEditNotice = (notice) => {
    setFormData({
      title: notice.title,
      content: notice.content,
      priority: notice.priority,
    });
    setSelectedNotice(notice);
    setShowEditModal(true);
  };

  const handleDeleteNotice = (notice) => {
    setSelectedNotice(notice);
    setShowDeleteModal(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSaveNotice = () => {
    if (selectedNotice) {
      // Edit existing notice
      setNotices(
        notices.map((notice) =>
          notice.id === selectedNotice.id ? { ...notice, ...formData } : notice
        )
      );
    } else {
      // Add new notice
      const newNotice = {
        id: Date.now(),
        ...formData,
        author: "Current User",
        date: new Date().toISOString().split("T")[0],
      };
      setNotices([...notices, newNotice]);
    }

    setShowAddModal(false);
    setShowEditModal(false);
  };

  const handleConfirmDelete = () => {
    setNotices(notices.filter((notice) => notice.id !== selectedNotice.id));
    setShowDeleteModal(false);
    setSelectedNotice(null);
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
    <div className="notice-board">
      <div className="board-header">
        <h1>Notice Board</h1>
        <button className="primary-button" onClick={handleAddNotice}>
          Post Notice
        </button>
      </div>

      <div className="notices-container">
        {notices.map((notice) => (
          <Card
            key={notice.id}
            className={`notice-card ${getPriorityClass(notice.priority)}`}
          >
            <div className="notice-header">
              <h3>{notice.title}</h3>
              <div className="notice-actions">
                <span
                  className={`priority-badge ${getPriorityClass(
                    notice.priority
                  )}`}
                >
                  {notice.priority}
                </span>
                <button
                  className="action-button edit"
                  onClick={() => handleEditNotice(notice)}
                >
                  Edit
                </button>
                <button
                  className="action-button delete"
                  onClick={() => handleDeleteNotice(notice)}
                >
                  Delete
                </button>
              </div>
            </div>
            <div className="notice-content">
              <p>{notice.content}</p>
            </div>
            <div className="notice-footer">
              <span className="author">By {notice.author}</span>
              <span className="date">{notice.date}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Add/Edit Notice Modal */}
      <Modal
        isOpen={showAddModal || showEditModal}
        onClose={() => {
          setShowAddModal(false);
          setShowEditModal(false);
        }}
        title={selectedNotice ? "Edit Notice" : "Post New Notice"}
        size="large"
      >
        <div className="modal-form">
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
            <label htmlFor="content">Content</label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleFormChange}
              className="form-control"
              rows="6"
            />
          </div>

          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleFormChange}
              className="form-control"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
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
            <button className="primary-button" onClick={handleSaveNotice}>
              {selectedNotice ? "Update" : "Post"}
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
            Are you sure you want to delete the notice{" "}
            <strong>"{selectedNotice?.title}"</strong>?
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

export default NoticeBoard;
