import { useState } from "react";
import Card from "../../components/Card/Card";
import Modal from "../../components/Modal/Modal";
import "./ProfileSettings.css";

const ProfileSettings = () => {
  console.log("ProfileSettings component rendered");
  const [activeTab, setActiveTab] = useState("profile");
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [showBackupModal, setShowBackupModal] = useState(false);

  const [profileData, setProfileData] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    contact: "+1234567890",
    class: "10A",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData({
      ...profileData,
      [name]: value,
    });
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData({
      ...passwordData,
      [name]: value,
    });
  };

  const handleProfileSave = () => {
    // Save profile logic
    console.log("Profile saved:", profileData);
    alert("Profile updated successfully!");
  };

  const handlePasswordSave = () => {
    // Save password logic
    console.log("Password changed:", passwordData);
    alert("Password changed successfully!");
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    });
    setShowChangePasswordModal(false);
  };

  const handleBackup = () => {
    // Backup logic
    console.log("Backup initiated");
    alert("Backup completed successfully!");
    setShowBackupModal(false);
  };

  const handleRestore = () => {
    // Restore logic
    console.log("Restore initiated");
    alert("Data restored successfully!");
  };

  return (
    <div className="profile-settings">
      <div className="settings-header">
        <h1>Profile & Settings</h1>
      </div>

      <div className="settings-tabs">
        <button
          className={`tab-button ${activeTab === "profile" ? "active" : ""}`}
          onClick={() => setActiveTab("profile")}
        >
          Profile
        </button>
        <button
          className={`tab-button ${activeTab === "security" ? "active" : ""}`}
          onClick={() => setActiveTab("security")}
        >
          Security
        </button>
        <button
          className={`tab-button ${activeTab === "backup" ? "active" : ""}`}
          onClick={() => setActiveTab("backup")}
        >
          Backup & Restore
        </button>
      </div>

      <div className="settings-content">
        {activeTab === "profile" && (
          <Card title="Profile Information">
            <div className="profile-form">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={profileData.name}
                  onChange={handleProfileChange}
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={profileData.email}
                  onChange={handleProfileChange}
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact">Contact</label>
                <input
                  type="text"
                  id="contact"
                  name="contact"
                  value={profileData.contact}
                  onChange={handleProfileChange}
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label htmlFor="class">Class</label>
                <input
                  type="text"
                  id="class"
                  name="class"
                  value={profileData.class}
                  onChange={handleProfileChange}
                  className="form-control"
                />
              </div>

              <button className="save-button" onClick={handleProfileSave}>
                Save Changes
              </button>
            </div>
          </Card>
        )}

        {activeTab === "security" && (
          <Card title="Security Settings">
            <div className="security-settings">
              <button
                className="secondary-button"
                onClick={() => setShowChangePasswordModal(true)}
              >
                Change Password
              </button>

              <div className="security-option">
                <h3>Two-Factor Authentication</h3>
                <p>Enable two-factor authentication for enhanced security</p>
                <button className="toggle-button">Enable</button>
              </div>

              <div className="security-option">
                <h3>Login Sessions</h3>
                <p>View and manage your active login sessions</p>
                <button className="secondary-button">View Sessions</button>
              </div>
            </div>
          </Card>
        )}

        {activeTab === "backup" && (
          <Card title="Backup & Restore">
            <div className="backup-settings">
              <div className="backup-option">
                <h3>Local Backup</h3>
                <p>Create a backup of your data to your local device</p>
                <button
                  className="secondary-button"
                  onClick={() => setShowBackupModal(true)}
                >
                  Create Backup
                </button>
              </div>

              <div className="backup-option">
                <h3>Restore Data</h3>
                <p>Restore your data from a previous backup</p>
                <button className="secondary-button" onClick={handleRestore}>
                  Restore from Backup
                </button>
              </div>

              <div className="backup-option">
                <h3>Auto Backup</h3>
                <p>Automatically backup your data daily</p>
                <button className="toggle-button">Enable</button>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Change Password Modal */}
      <Modal
        isOpen={showChangePasswordModal}
        onClose={() => setShowChangePasswordModal(false)}
        title="Change Password"
      >
        <div className="modal-form">
          <div className="form-group">
            <label htmlFor="currentPassword">Current Password</label>
            <input
              type="password"
              id="currentPassword"
              name="currentPassword"
              value={passwordData.currentPassword}
              onChange={handlePasswordChange}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="newPassword">New Password</label>
            <input
              type="password"
              id="newPassword"
              name="newPassword"
              value={passwordData.newPassword}
              onChange={handlePasswordChange}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmNewPassword">Confirm New Password</label>
            <input
              type="password"
              id="confirmNewPassword"
              name="confirmNewPassword"
              value={passwordData.confirmNewPassword}
              onChange={handlePasswordChange}
              className="form-control"
            />
          </div>

          <div className="modal-actions">
            <button
              className="secondary-button"
              onClick={() => setShowChangePasswordModal(false)}
            >
              Cancel
            </button>
            <button className="primary-button" onClick={handlePasswordSave}>
              Change Password
            </button>
          </div>
        </div>
      </Modal>

      {/* Backup Modal */}
      <Modal
        isOpen={showBackupModal}
        onClose={() => setShowBackupModal(false)}
        title="Create Backup"
      >
        <div className="backup-modal">
          <p>Creating a backup of your data. This may take a few moments.</p>
          <div className="backup-progress">
            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
          </div>
          <div className="modal-actions">
            <button className="primary-button" onClick={handleBackup}>
              Complete Backup
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ProfileSettings;
