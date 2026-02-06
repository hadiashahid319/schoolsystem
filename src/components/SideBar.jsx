
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { 
  FaGraduationCap, FaUsers, FaWallet, FaBullhorn, 
  FaBus, FaThLarge, FaSignOutAlt, FaChevronRight ,FaReceipt
} from "react-icons/fa";
import styles from "./SideBar.module.css";
import logo from "../assets/logo.png";

export default function SideBar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [open, setOpen] = useState({
    student: false,
    staff: false,
    finance: false,
    notice: false,
    transport: false,
    fee:false,
  });

  const toggle = (key) => {
    setOpen((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isActive = (path) => location.pathname === path ? styles.active : "";

  return (
    <div className={styles.sidebar}>
      {/* --- LOGO SECTION --- */}
      <div className={styles.logoWrapper} onClick={() => navigate("/")}>
        <div className={styles.circleLogo}>
          <img src={logo} alt="Logo" />
        </div>
        <div className={styles.logoText}>
          <h2>SMS</h2>
          <span>admin dashboard</span>
        </div>
      </div>

      {/* --- MENU SECTION --- */}
      <ul className={styles.menu}>
        <li className={`${styles.menuItem} ${isActive("/")}`} onClick={() => navigate("/")}>
          <FaThLarge className={styles.icon} />
          <span>Dashboard</span>
        </li>

        {/* Sections logic (Same as before but with updated CSS classes) */}
        {[
          { key: "student", label: "Students", icon: <FaGraduationCap />, sub: [{l: "Add Student", p: "/add-student"}, {l: "Admissions", p: "/pending"}] },
          { key: "staff", label: "Staff", icon: <FaUsers />, sub: [{l: "Add Staff", p: "/add-staff"}, {l: "Leaves", p: "/staff-leave"}] },
          { key: "finance", label: "Finance", icon: <FaWallet />, sub: [{l: "Income", p: "/income"}, {l: "Expenses", p: "/expenses"}] },
          { key: "transport", label: "Transport", icon: <FaBus />, sub: [{l: "Transport Fee", p: "/transport-fee"}] },
          { key: "fee", label: "Fee", icon: <FaReceipt/>, sub: [{l: " Student Fees", p: "/boarding-fees"}] },
          { key: "notice", label: "Notices", icon: <FaBullhorn />, sub: [{l: "Add Notice", p: "/add-notice"}] },
        ].map((item) => (
          <li key={item.key} className={styles.parentItem}>
            <div className={styles.menuItem} onClick={() => toggle(item.key)}>
              <div className={styles.mainLink}>
                <span className={styles.icon}>{item.icon}</span>
                <span>{item.label}</span>
              </div>
              <FaChevronRight className={`${styles.arrow} ${open[item.key] ? styles.rotate : ""}`} />
            </div>
            <ul className={`${styles.subMenu} ${open[item.key] ? styles.show : ""}`}>
              {item.sub.map((s, i) => (
                <li key={i} onClick={() => navigate(s.p)}>{s.l}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      {/* --- LOGOUT --- */}
      <div className={styles.sidebarFooter}>
        <button className={styles.logoutBtn} onClick={() => navigate("/login")}>
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}