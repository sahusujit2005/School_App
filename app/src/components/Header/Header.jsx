import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useDarkMode from "../../hooks/useDarkMode";
import authService from "../../services/authService";
import "./Header.css";

const Header = ({ title, userRole, userName, onLogout }) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isDarkMode, toggleDarkMode] = useDarkMode();
  const navigate = useNavigate();

  const toggleProfileMenu = () => {
    setShowProfileMenu(!showProfileMenu);
  };

  const handleLogout = () => {
    // Call the logout function from authService
    authService.logout();
    // Navigate to login page
    navigate("/login");
    // Call the onLogout prop if provided
    if (onLogout) {
      onLogout();
    }
  };

  return (
    <header className="app-header">
      <div className="header-left">
        <h1>{title}</h1>
      </div>

      <div className="header-right">
        <button className="dark-mode-toggle" onClick={toggleDarkMode}>
          {isDarkMode ? "☀️" : "🌙"}
        </button>

        <div className="profile-menu">
          <button className="profile-button" onClick={toggleProfileMenu}>
            <div className="profile-avatar">
              {userName?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <span className="user-info">
              <span className="user-name">{userName}</span>
              <span className="user-role">{userRole}</span>
            </span>
          </button>

          {showProfileMenu && (
            <div className="profile-dropdown">
              <button className="dropdown-item">Profile</button>
              <button className="dropdown-item">Settings</button>
              <button className="dropdown-item" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
