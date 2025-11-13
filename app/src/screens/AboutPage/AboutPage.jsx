import "./AboutPage.css";

const AboutPage = () => {
  return (
    <div className="about-page">
      <div className="about-header">
        <h1>About School Management System</h1>
      </div>

      <div className="about-content">
        <div className="about-section">
          <h2>Our School</h2>
          <p>
            Welcome to our School Management System. This comprehensive platform
            is designed to streamline educational administration, enhance
            communication, and improve the overall learning experience for
            students, teachers, and administrators.
          </p>
        </div>

        <div className="about-section">
          <h2>Features</h2>
          <ul>
            <li>Role-based access control for Admin, Teachers, and Students</li>
            <li>Attendance tracking and management</li>
            <li>Homework and assignment distribution</li>
            <li>Examination and grading system</li>
            <li>Fee management and tracking</li>
            <li>Notice board for announcements</li>
            <li>Timetable management</li>
            <li>Offline mode with data synchronization</li>
            <li>Dark and light mode support</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Development Team</h2>
          <p>
            This system was developed by our dedicated team of educational
            technology specialists and software engineers who are passionate
            about improving the educational experience through innovative
            technology solutions.
          </p>
        </div>

        <div className="about-section">
          <h2>Contact Information</h2>
          <p>
            For technical support or inquiries, please contact our support team:
          </p>
          <p>Email: support@schoolapp.com</p>
          <p>Phone: +1 (555) 123-4567</p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
