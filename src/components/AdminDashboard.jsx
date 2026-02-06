// import React from "react";
// import { useNavigate } from "react-router-dom";
// import styles from "./AdminDashboard.module.css";
// import logo from "../assets/logo.png"; 
// import addStaffIcon from "../assets/Stafficon.jpg";
// import addStudentIcon from "../assets/studenticon.jpg";

// export default function AdminDashboard() {
//   const navigate = useNavigate(); // hook for navigation

//   const dashboardItems = [
//     { name: "Add Staff", icon: addStaffIcon, path: "/add-staff" },
//     { name: "Add Student", icon: addStudentIcon, path: "/add-student" },
//     { name: "Take Attendance", icon: addStaffIcon, path: "/staff-attendance" },
//     { name: "Collect Fees", icon: addStaffIcon, path: "/collect-fees" },
//     { name: "Transport Fees", icon: addStaffIcon, path: "/transport-fees" },
//     { name: "Boarding Fees", icon: addStaffIcon, path: "/boarding-fees" },
//     { name: "Add Income", icon: addStaffIcon, path: "/add-income" },
//     { name: "Add Expense", icon: addStaffIcon, path: "/add-expense" },
//     { name: "Add Notice", icon: addStaffIcon, path: "/add-notice" },
//     { name: "Staff Leave", icon: addStaffIcon, path: "/staff-leave" },
//   ];

//   return (
//     <div className={styles.dashboardContainer}>
//       {/* Sidebar */}
//       <div className={styles.sidebar}>
//         <div className={styles.logo}>
//           <img src={logo} alt="School System Logo" />
//         </div>
//         <ul>
//           <li>Dashboard</li>
//           <li>Finance</li>
//           <li>Staff</li>
//           <li>Fees</li>
//           <li>Classes</li>
//           <li>Homework</li>
//           <li>Exams</li>
//           <li>Reports</li>
//         </ul>
//       </div>

//       {/* Main Content */}
//       <div className={styles.mainContent}>
//         <div className={styles.dashboardGrid}>
//           {dashboardItems.map((item, index) => (
//             <div
//               className={styles.card}
//               key={index}
//               onClick={() => navigate(item.path)} // navigate to route
//               style={{ cursor: "pointer" }}
//             >
//               <img src={item.icon} alt={item.name} />
//               <span>{item.name}</span>
//             </div>
//           ))}
//         </div>

//         {/* Calendar + Notice Board */}
//         <div className={styles.bottomSection}>
//           <div className={styles.calendar}>
//             <h3>Calendar</h3>
//             <div className={styles.dummyCalendar}>[Calendar Placeholder]</div>
//           </div>

//           <div className={styles.noticeBoard}>
//             <h3>Notice Board</h3>
//             <div className={styles.notice}>Trip - 12 June 2026</div>
//             <div className={styles.notice}>Sports Day - 15 June 2026</div>
//           </div>
          
//         </div>
//       </div>
//     </div>
//   );
// }
import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import styles from "./AdminDashboard.module.css";
import logo from "../assets/logo.png"; 
import addStaffIcon from "../assets/Stafficon.jpg";
import addStudentIcon from "../assets/studenticon.jpg";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const dashboardItems = [
    { name: "Add Staff", icon: addStaffIcon, path: "/add-staff" },
    { name: "Add Student", icon: addStudentIcon, path: "/add-student" },
    { name: "Take Attendance", icon: addStaffIcon, path: "/staff-attendance" },
    { name: "Collect Fees", icon: addStaffIcon, path: "/collect-fees" },
    { name: "Transport Fees", icon: addStaffIcon, path: "/transport-fees" },
    { name: "Boarding Fees", icon: addStaffIcon, path: "/boarding-fees" },
    { name: "Add Income", icon: addStaffIcon, path: "/add-income" },
    { name: "Add Expense", icon: addStaffIcon, path: "/add-expense" },
    { name: "Add Notice", icon: addStaffIcon, path: "/add-notice" },
    { name: "Staff Leave", icon: addStaffIcon, path: "/staff-leave" },
  ];

  return (
    <div className={styles.dashboardContainer}>
      {/* Sidebar */}
      <div className={styles.sidebar}>
        <div className={styles.logo}>
          <img src={logo} alt="School System Logo" />
        </div>

        <ul>
          <li onClick={() => navigate("/")}>Dashboard</li>
          <li>Finance</li>
          <li>Staff</li>
          <li>Fees</li>
          <li>Classes</li>
          <li>Homework</li>
          <li>Exams</li>
          <li>Reports</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* Dashboard Grid */}
        <div className={styles.dashboardGrid}>
          {dashboardItems.map((item, index) => (
            <div
              key={index}
              className={styles.card}
              onClick={() => navigate(item.path)}
            >
              <img src={item.icon} alt={item.name} />
              <span>{item.name}</span>
            </div>
          ))}
        </div>

        {/* Calendar + Notice Board */}
        <div className={styles.bottomSection}>
          <div className={styles.calendar}>
            <h3>Calendar</h3>
            <div className={styles.dummyCalendar}>[Calendar Placeholder]</div>
          </div>

          <div className={styles.noticeBoard}>
            <h3>Notice Board</h3>
            <div className={styles.notice}>Trip - 12 June 2026</div>
            <div className={styles.notice}>Sports Day - 15 June 2026</div>
          </div>
        </div>

        {/* Selected page renders here without affecting sidebar */}
        <div className={styles.pageContent}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
