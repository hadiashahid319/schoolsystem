
import React, { useState, useEffect } from "react";
import { Card } from "react-bootstrap";
import { Users, Search, Bell, Clock } from "lucide-react";
import Sidebar from "./SideBar";
import styles from "./Dashboard.module.css";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend
} from "recharts";

export default function Dashboard() {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { title: "Students", value: "1500", bgColor: "#E7F0FF", iconBg: "#3D5EE1" },
    { title: "Teachers", value: "200", bgColor: "#FFF2D8", iconBg: "#FDB022" },
    { title: "Staff", value: "56", bgColor: "#FFE5EE", iconBg: "#FF4D94" },
    { title: "Earnings", value: "$19.3K", bgColor: "#D1FAE5", iconBg: "#10B981" },
  ];

  const examData = [
    { month: "Jan", teacher: 60, student: 40 },
    { month: "Feb", teacher: 50, student: 45 },
    { month: "Mar", teacher: 80, student: 70 },
    { month: "Apr", teacher: 90, student: 110 },
    { month: "May", teacher: 100, student: 80 },
    { month: "Jun", teacher: 70, student: 60 },
  ];

  const studentDistribution = [
    { name: "Male", value: 9000, color: "#4318FF" },
    { name: "Female", value: 6000, color: "#FFA500" },
  ];

  // Percentage Label Generator
  const renderCustomizedLabel = ({ name, percent }) => {
    return `${name}: ${(percent * 100).toFixed(0)}%`;
  };

  return (
    <div className={styles.layout}>
      {/* <Sidebar /> */}

      <div className={styles.dashboardMain}>
        {/* HEADER */}
        <div className={styles.topHeader}>
          <div className={styles.searchWrapper}>
            <Search size={20} className={styles.searchIcon} />
            <input type="text" placeholder="Search student records..." />
          </div>

          <div className={styles.headerRight}>
            <div className={styles.timeDisplay}>
              <Clock size={18} />
              <span>{currentTime}</span>
            </div>
            <div className={styles.iconCircle}>
              <Bell size={20} />
              <span className={styles.notifBadge}></span>
            </div>
            <div className={styles.userProfile}>
              <div className={styles.userText}>
                <p>Sir Ahmed</p>
                <span>Principal</span>
              </div>
              <img src="https://ui-avatars.com/api/?name=Ahmed&background=4c66fb&color=fff" alt="Profile" />
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <div className={styles.scrollContent}>
          
          {/* STATS */}
          <div className={styles.statsGrid} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '30px' }}>
            {stats.map((s, i) => (
              <Card key={i} className={styles.statCard} style={{ borderRadius: '15px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                <Card.Body style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{ backgroundColor: s.bgColor, padding: '15px', borderRadius: '12px' }}>
                    <div style={{ backgroundColor: s.iconBg, padding: '8px', borderRadius: '8px', display: 'flex' }}>
                      <Users size={20} color="#fff" />
                    </div>
                  </div>
                  <div>
                    <p style={{ margin: 0, color: '#64748b', fontSize: '14px' }}>{s.title}</p>
                    <h3 style={{ margin: 0, fontWeight: 'bold' }}>{s.value}</h3>
                  </div>
                </Card.Body>
              </Card>
            ))}
          </div>

          {/* CHARTS */}
          <div className={styles.chartsGrid} style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '20px' }}>
            
            {/* BAR CHART */}
            <Card className={styles.chartCard} style={{ borderRadius: '15px', padding: '20px', border: 'none' }}>
              <h5 style={{ marginBottom: '20px', fontWeight: 'bold' }}>All Exam Result</h5>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={examData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Legend iconType="circle" />
                  <Bar name="Teachers" dataKey="teacher" fill="#4c66fb" radius={[4, 4, 0, 0]} barSize={12} />
                  <Bar name="Students" dataKey="student" fill="#feb022" radius={[4, 4, 0, 0]} barSize={12} />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            {/* PIE CHART WITH PERCENTAGE */}
            <Card className={styles.chartCard} style={{ borderRadius: '15px', padding: '20px', border: 'none' }}>
              <h5 style={{ marginBottom: '20px', fontWeight: 'bold' }}>Students Distribution</h5>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={studentDistribution}
                    innerRadius={70}
                    outerRadius={90}
                    paddingAngle={8}
                    dataKey="value"
                    label={renderCustomizedLabel} // Percentage yahan se aa rahi hai
                  >
                    {studentDistribution.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value} Students`} />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            </Card>

          </div>
        </div>
      </div>
    </div>
  );
}