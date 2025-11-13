import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import "./App.css";

// Screens
import AboutPage from "./screens/AboutPage/AboutPage";
import AdminDashboard from "./screens/AdminDashboard/AdminDashboard";
import AttendanceManagement from "./screens/AttendanceManagement/AttendanceManagement";
import ClassManagement from "./screens/ClassManagement/ClassManagement";
import ExamsMarks from "./screens/ExamsMarks/ExamsMarks";
import FeesManagement from "./screens/FeesManagement/FeesManagement";
import HomeworkManagement from "./screens/HomeworkManagement/HomeworkManagement";
import LoginScreen from "./screens/LoginScreen/LoginScreen";
import NoticeBoard from "./screens/NoticeBoard/NoticeBoard";
import ProfileSettings from "./screens/ProfileSettings/ProfileSettings";
import RegistrationScreen from "./screens/RegistrationScreen/RegistrationScreen";
import SplashScreen from "./screens/SplashScreen/SplashScreen";
import StudentDashboard from "./screens/StudentDashboard/StudentDashboard";
import StudentManagement from "./screens/StudentManagement/StudentManagement";
import TeacherDashboard from "./screens/TeacherDashboard/TeacherDashboard";
import TeacherManagement from "./screens/TeacherManagement/TeacherManagement";
import Unauthorized from "./screens/Unauthorized/Unauthorized";

// Student Screens
import StudentAttendance from "./screens/StudentDashboard/StudentAttendance";
import StudentExams from "./screens/StudentDashboard/StudentExams";
import StudentFees from "./screens/StudentDashboard/StudentFees";
import StudentHomework from "./screens/StudentDashboard/StudentHomework";
import StudentSubjects from "./screens/StudentDashboard/StudentSubjects";
import StudentTimetable from "./screens/StudentDashboard/StudentTimetable";

// Components
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/register" element={<RegistrationScreen />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="/about" element={<AboutPage />} />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <ProfileSettings />
              </ProtectedRoute>
            }
          />
          <Route path="/notices" element={<NoticeBoard />} />

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/students"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <StudentManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/teachers"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <TeacherManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/classes"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <ClassManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/attendance"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AttendanceManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/homework"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <HomeworkManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/fees"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <FeesManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/exams"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <ExamsMarks />
              </ProtectedRoute>
            }
          />

          {/* Teacher Routes */}
          <Route
            path="/teacher"
            element={
              <ProtectedRoute allowedRoles={["teacher"]}>
                <TeacherDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher/attendance"
            element={
              <ProtectedRoute allowedRoles={["teacher"]}>
                <AttendanceManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher/homework"
            element={
              <ProtectedRoute allowedRoles={["teacher"]}>
                <HomeworkManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher/exams"
            element={
              <ProtectedRoute allowedRoles={["teacher"]}>
                <ExamsMarks />
              </ProtectedRoute>
            }
          />

          {/* Student Routes */}
          <Route
            path="/student"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/subjects"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <StudentSubjects />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/attendance"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <StudentAttendance />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/homework"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <StudentHomework />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/exams"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <StudentExams />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/timetable"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <StudentTimetable />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/fees"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <StudentFees />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
