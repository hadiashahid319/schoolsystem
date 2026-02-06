import React, { useState, useEffect } from "react";
import { Link, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { 
  FaChalkboardTeacher, FaUserCheck, FaFileUpload, 
  FaMoneyCheckAlt, FaQuestionCircle, FaHome, 
  FaSignOutAlt, FaBell, FaSearch, FaUserCircle
} from "react-icons/fa";
import styles from "./TeacherDashboard.module.css";

// Components
import SalaryPortal from "./SalaryPortal";
import CreateQuiz from "./CreateQuiz";
import AddTask from "./AddTask";
import Attendance from "./Attendance";

export default function TeacherDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  return (
    <div className={styles.appContainer}>
      {/* --- SIDEBAR: Fixed & Structured --- */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <div className={styles.logoBox}><FaChalkboardTeacher /></div>
          <h3>EduSystem</h3>
        </div>

        <nav className={styles.navigation}>
          <Link to="/teacher" className={location.pathname === "/teacher" ? styles.navActive : ""}>
            <FaHome /> Dashboard
          </Link>
          <Link to="/teacher/attendance" className={location.pathname.includes("attendance") ? styles.navActive : ""}>
            <FaUserCheck /> Attendance
          </Link>
          <Link to="/teacher/add-task" className={location.pathname.includes("add-task") ? styles.navActive : ""}>
            <FaFileUpload /> Assignments
          </Link>
          <Link to="/teacher/quiz" className={location.pathname.includes("quiz") ? styles.navActive : ""}>
            <FaQuestionCircle /> Quiz Engine
          </Link>
          <Link to="/teacher/salary" className={location.pathname.includes("salary") ? styles.navActive : ""}>
            <FaMoneyCheckAlt /> Salary Portal
          </Link>
        </nav>

        <div className={styles.sidebarFooter}>
          <button className={styles.logoutBtn} onClick={() => window.confirm("Logout?") && navigate("/login")}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </aside>

      {/* --- MAIN CONTENT --- */}
      <main className={styles.mainArea}>
        <header className={styles.topBar}>
          <div className={styles.searchBar}>
            <FaSearch />
            <input type="text" placeholder="Search student records..." />
          </div>
          <div className={styles.userActions}>
            <div className={styles.iconButton}><FaBell /><span></span></div>
            <div className={styles.profileStrip}>
              <div className={styles.profileText}>
                <span>{greeting},</span>
                <strong>Sir Ahmed</strong>
              </div>
              <FaUserCircle className={styles.userIcon} />
            </div>
          </div>
        </header>

        <section className={styles.pageContent}>
          <Routes>
            <Route index element={<TeacherHero />} />
            <Route path="attendance" element={<Attendance />} />
            <Route path="add-task" element={<AddTask />} />
            <Route path="quiz" element={<CreateQuiz />} />
            <Route path="salary" element={<SalaryPortal />} />
          </Routes>
        </section>
      </main>
    </div>
  );
}
function TeacherHero() {
  return (
    <div className={styles.heroWrapper}>
      <div className={styles.welcomeBanner}>
        <h2>Welcome back, Sir Ahmed! 👋</h2>
        <p>Here’s what’s happening with your classes today.</p>
      </div>

      <div className={styles.statsRow}>
        {/* Card 1 */}
        <div className={`${styles.dataCard} ${styles.cardBlue}`}>
          <div className={styles.cardIcon}><FaChalkboardTeacher /></div>
          <div className={styles.cardInfo}>
            <span>Total Students</span>
            <h3>48</h3>
            <p className={styles.trendUp}>+2 this month</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className={`${styles.dataCard} ${styles.cardOrange}`}>
          <div className={styles.cardIcon}><FaFileUpload /></div>
          <div className={styles.cardInfo}>
            <span>Tasks Pending</span>
            <h3>03</h3>
            <p className={styles.trendNeutral}>Due by tomorrow</p>
          </div>
        </div>

        {/* Card 3 */}
        <div className={`${styles.dataCard} ${styles.cardGreen}`}>
          <div className={styles.cardIcon}><FaUserCheck /></div>
          <div className={styles.cardInfo}>
            <span>Avg. Attendance</span>
            <h3>94%</h3>
            <p className={styles.trendUp}>↑ 3% from last week</p>
          </div>
        </div>
      </div>

     <div className={styles.activityBox}>
  <div className={styles.activityHeader}>
    <h4>Recent Activity Feed</h4>
    <button className={styles.textBtn}>Mark all as read</button>
  </div>
  
  <div className={styles.activityList}>
    {/* Item 1 */}
    <div className={styles.logItem}>
      <div className={`${styles.iconCircle} ${styles.bgPurple}`}>
        <FaQuestionCircle />
      </div>
      <div className={styles.logContent}>
        <div className={styles.logMain}>
          <p>Mathematics quiz published for <strong>Class 10-A</strong></p>
          <span className={styles.timeBadge}>10 mins ago</span>
        </div>
        <p className={styles.logDesc}>Topic: Quadratic Equations | 20 Questions</p>
      </div>
    </div>

    {/* Item 2 */}
    <div className={styles.logItem}>
      <div className={`${styles.iconCircle} ${styles.bgGreen}`}>
        <FaUserCheck />
      </div>
      <div className={styles.logContent}>
        <div className={styles.logMain}>
          <p>Attendance marked for <strong>Class 9-C</strong></p>
          <span className={styles.timeBadge}>2 hours ago</span>
        </div>
        <p className={styles.logDesc}>38/40 students present today.</p>
      </div>
    </div>

    {/* Item 3 */}
    <div className={styles.logItem}>
      <div className={`${styles.iconCircle} ${styles.bgOrange}`}>
        <FaFileUpload />
        </div>
            <div className={styles.logContent}>
            <div className={styles.logMain}>
            <p>New Assignment: <strong>Calculus Basics</strong></p>
            <span className={styles.timeBadge}>Yesterday</span>
            </div>
            <p className={styles.logDesc}>Assigned to all 12th Grade sections.</p>
            </div>
            </div>
        </div>
        </div>
    </div>

  );
}