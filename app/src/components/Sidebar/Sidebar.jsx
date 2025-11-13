import { useNavigate } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = ({ userRole, activeItem, onItemClick }) => {
  const navigate = useNavigate();

  // Define menu items based on user role
  const getMenuItems = () => {
    switch (userRole) {
      case "admin":
        return [
          { id: "dashboard", label: "Dashboard", icon: "📊", path: "/admin" },
          {
            id: "students",
            label: "Students",
            icon: "👨‍🎓",
            path: "/admin/students",
          },
          {
            id: "teachers",
            label: "Teachers",
            icon: "👩‍🏫",
            path: "/admin/teachers",
          },
          {
            id: "classes",
            label: "Classes",
            icon: "📚",
            path: "/admin/classes",
          },
          {
            id: "attendance",
            label: "Attendance",
            icon: "✅",
            path: "/admin/attendance",
          },
          { id: "fees", label: "Fees", icon: "💰", path: "/admin/fees" },
          {
            id: "homework",
            label: "Homework",
            icon: "📝",
            path: "/admin/homework",
          },
          { id: "exams", label: "Exams", icon: "✏️", path: "/admin/exams" },
          { id: "notices", label: "Notices", icon: "📢", path: "/notices" },
          { id: "settings", label: "Settings", icon: "⚙️", path: "/settings" },
        ];
      case "teacher":
        return [
          { id: "dashboard", label: "Dashboard", icon: "📊", path: "/teacher" },
          {
            id: "classes",
            label: "My Classes",
            icon: "📚",
            path: "/teacher/classes",
          },
          {
            id: "attendance",
            label: "Attendance",
            icon: "✅",
            path: "/teacher/attendance",
          },
          {
            id: "homework",
            label: "Homework",
            icon: "📝",
            path: "/teacher/homework",
          },
          { id: "marks", label: "Marks", icon: "📈", path: "/teacher/exams" },
          { id: "notices", label: "Notices", icon: "📢", path: "/notices" },
          { id: "settings", label: "Settings", icon: "⚙️", path: "/settings" },
        ];
      case "student":
        return [
          { id: "dashboard", label: "Dashboard", icon: "📊", path: "/student" },
          {
            id: "subjects",
            label: "My Subjects",
            icon: "📚",
            path: "/student/subjects",
          },
          {
            id: "attendance",
            label: "Attendance",
            icon: "✅",
            path: "/student/attendance",
          },
          {
            id: "homework",
            label: "Homework",
            icon: "📝",
            path: "/student/homework",
          },
          { id: "exams", label: "Exams", icon: "✏️", path: "/student/exams" },
          { id: "fees", label: "Fees", icon: "💰", path: "/student/fees" },
          { id: "notices", label: "Notices", icon: "📢", path: "/notices" },
          {
            id: "timetable",
            label: "Timetable",
            icon: "📅",
            path: "/student/timetable",
          },
          { id: "settings", label: "Settings", icon: "⚙️", path: "/settings" },
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  const handleItemClick = (item) => {
    console.log("Sidebar item clicked:", item);
    onItemClick(item.id);
    navigate(item.path);
  };

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <h2>SchoolApp</h2>
      </div>

      <nav className="sidebar-nav">
        <ul>
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                className={`nav-item ${activeItem === item.id ? "active" : ""}`}
                onClick={() => handleItemClick(item)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
