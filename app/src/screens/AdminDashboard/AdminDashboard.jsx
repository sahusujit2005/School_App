import Header from "../../components/Header/Header";
import Sidebar from "../../components/Sidebar/Sidebar";
import useBreakpoint from "../../hooks/useBreakpoint";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const breakpoint = useBreakpoint();

  const handleLogout = () => {
    // Handle logout logic
    console.log("Logout clicked");
  };

  const handleSidebarItemClick = (itemId) => {
    // Handle navigation based on itemId
    console.log("Navigating to:", itemId);
  };

  return (
    <div className="admin-dashboard">
      <Header
        title="Admin Dashboard"
        userRole="Admin"
        userName="Admin User"
        onLogout={handleLogout}
      />

      <div className="dashboard-layout">
        <Sidebar
          userRole="admin"
          activeItem="dashboard"
          onItemClick={handleSidebarItemClick}
        />

        <div className={`dashboard-content ${breakpoint}`}>
          {/* Stats Cards */}
          <div className="stats-cards">
            <div className="stat-card">
              <h3>Total Students</h3>
              <p className="stat-value">1240</p>
            </div>

            <div className="stat-card">
              <h3>Total Teachers</h3>
              <p className="stat-value">85</p>
            </div>

            <div className="stat-card">
              <h3>Total Classes</h3>
              <p className="stat-value">24</p>
            </div>

            <div className="stat-card">
              <h3>Attendance Rate</h3>
              <p className="stat-value">92%</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <h2>Quick Actions</h2>
            <div className="actions-grid">
              <button className="action-button">Add Student</button>
              <button className="action-button">Add Teacher</button>
              <button className="action-button">Manage Fees</button>
              <button className="action-button">Manage Exams</button>
              <button className="action-button">Attendance</button>
              <button className="action-button">Homework</button>
              <button className="action-button">Notices</button>
              <button className="action-button">Timetable</button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="recent-activity">
            <h2>Recent Activity</h2>
            <div className="activity-list">
              <div className="activity-item">
                <p>New student registered: John Doe</p>
                <span className="time">2 hours ago</span>
              </div>
              <div className="activity-item">
                <p>Fee payment received for Class 10A</p>
                <span className="time">5 hours ago</span>
              </div>
              <div className="activity-item">
                <p>Exam schedule updated for Term 2</p>
                <span className="time">1 day ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
