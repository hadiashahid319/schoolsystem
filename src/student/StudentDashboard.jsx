
import { Link, Routes, Route, useLocation } from "react-router-dom";
import { FaUser, FaBook, FaMoneyBillWave, FaClipboardList, FaGraduationCap, FaHome } from "react-icons/fa";
import styles from "./StudentDashboard.module.css";
import Homework from "./HomeWork";
import Grades from "./Grades";
import Fees from "./Fees";
import Courses from "./Courses";
import Profile from "./Profile";



export default function StudentDashboard() {
  const location = useLocation();
  const isHome = location.pathname === "/student" || location.pathname === "/student/";

  return (
    <div className={styles.container}>
      {/* 1. Sidebar Section */}
      <aside className={styles.sidebar}>
        <div className={styles.profileSection}>
          <div className={styles.avatar}>AK</div>
          <h3>Ali Khan</h3>
          <span>Roll No: 2024-05</span>
        </div>
        
        <nav className={styles.nav}>
          <Link to="/student" className={isHome ? styles.activeLink : ""}><FaHome /> Dashboard</Link>
          <Link to="/student/profile" className={location.pathname.includes("profile") ? styles.activeLink : ""}><FaUser /> Profile</Link>
          <Link to="/student/courses" className={location.pathname.includes("courses") ? styles.activeLink : ""}><FaBook /> Courses</Link>
          <Link to="/student/homework" className={location.pathname.includes("homework") ? styles.activeLink : ""}><FaClipboardList /> Homework</Link>
          <Link to="/student/fees" className={location.pathname.includes("fees") ? styles.activeLink : ""}><FaMoneyBillWave /> Fees</Link>
          <Link to="/student/grades" className={location.pathname.includes("grades") ? styles.activeLink : ""}><FaGraduationCap /> Grades</Link>
        </nav>
      </aside>

      {/* 2. Main Content Area */}
      <main className={styles.mainContent}>
        <div className={styles.contentWrapper}>
          <Routes>
            {/* Dashboard Home (Cards) */}
            <Route index element={
              <>
                <header className={styles.header}>
                  <h1>Welcome Back, Ali! 👋</h1>
                  <p>Check your latest updates and academic progress below.</p>
                </header>
                <div className={styles.statsGrid}>
                  <div className={styles.statCard}><h3>85%</h3><p>Attendance</p></div>
                  <div className={styles.statCard}><h3>A-</h3><p>Last Grade</p></div>
                  <div className={styles.statCard}><h3>03</h3><p>New Tasks</p></div>
                </div>
                <div className={styles.quickCards}>
                  <Link to="/student/homework" className={styles.qCard}><FaClipboardList size={25} /><h3>Homework</h3></Link>
                  <Link to="/student/fees" className={styles.qCard}><FaMoneyBillWave size={25} /><h3>Fee Portal</h3></Link>
                  <Link to="/student/courses" className={styles.qCard}><FaBook size={25} /><h3>My Courses</h3></Link>
                </div>
              </>
            } />
            
            {/* Sub-Pages Routing */}
            <Route path="profile" element={<Profile/>} />
            <Route path="courses" element={<Courses/>} />
            <Route path="fees" element={<Fees/>} />
            <Route path="grades" element={<Grades/>} />
            <Route path="homework" element={<Homework/>} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

