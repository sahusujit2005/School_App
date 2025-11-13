import { useNavigate } from "react-router-dom";
import "./Unauthorized.css";

const Unauthorized = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleGoHome = () => {
    navigate("/login");
  };

  return (
    <div className="unauthorized-screen">
      <div className="unauthorized-container">
        <h1>403</h1>
        <h2>Access Denied</h2>
        <p>You do not have permission to view this page.</p>
        <div className="unauthorized-actions">
          <button onClick={handleGoBack} className="btn-secondary">
            Go Back
          </button>
          <button onClick={handleGoHome} className="btn-primary">
            Go to Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
