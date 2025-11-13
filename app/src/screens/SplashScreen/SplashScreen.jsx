import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./SplashScreen.css";

const SplashScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to login screen after 3 seconds
    const timer = setTimeout(() => {
      navigate("/login");
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash-screen">
      <div className="splash-content">
        <div className="school-logo">
          {/* Replace with actual school logo */}
          <div className="logo-placeholder"> SCHOOL LOGO </div>
        </div>
        <h1 className="school-name">School Management System</h1>
        <div className="loading-spinner"></div>
      </div>
    </div>
  );
};

export default SplashScreen;
