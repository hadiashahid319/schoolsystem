
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SideBar from "./components/SideBar";
import Dashboard from "./components/Dashboard";
import TeacherDashboard from "./teacher/TeacherDashboard";
import AddStudent from "./components/AddStudent";
import PendingAdmission from "./components/PendingAdmission";
import AddStaff from "./components/AddStaff";
import StaffLeave from "./components/StaffLeave";
import AddIncome from "./components/AddIncome";
import AddExpenses from "./components/AddExpenses";
import BoardingFees from "./components/BoardingFees";
import TransportFee from "./components/TransportFees";
import AddNotice from "./components/AddNotice";
import StudentDashboard from "./student/StudentDashboard";
import Login from "./components/Login";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/*" element={
          <div style={{ display: "flex", width: "100vw", minHeight: "100vh" }}>
            <SideBar />
            <div style={{ flex: 1, backgroundColor: "#f8f9fe", display: "flex", justifyContent: "center", padding: "40px 20px" }}>
              <div style={{ width: "100%", maxWidth: "1100px" }}>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="add-student" element={<AddStudent />} />
                  <Route path="pending-admission" element={<PendingAdmission />} />
                  <Route path="add-staff" element={<AddStaff />} />
                  <Route path="staff-leave" element={<StaffLeave />} />
                  <Route path="income" element={<AddIncome />} />
                  <Route path="expenses" element={<AddExpenses />} />
                  <Route path="boarding-fees" element={<BoardingFees />} />
                  <Route path="transport-fee" element={<TransportFee />} />
                  <Route path="add-notice" element={<AddNotice />} />
                </Routes>
              </div>
            </div>
          </div>
        } />
        <Route path="/student/*" element={<StudentDashboard />} />
        <Route path="/teacher/*" element={<TeacherDashboard />} />
         <Route path="/login" element={<Login/>} />
      </Routes>
    </Router>
  );
}

export default App;