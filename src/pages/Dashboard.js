import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import axios from "axios"; // for API requests
import UsersList from "../components/UserComponent";

const Categories = () => <p>Manage your categories here.</p>;
const Products = () => <p>Manage your products here.</p>;

const styles = {
  dashboardWrapper: { display: "flex", minHeight: "100vh" },
  contentArea: { flexGrow: 1, padding: "40px 20px", backgroundColor: "#f4f7f6" },
  header: { color: "#2c3e50", borderBottom: `2px solid #3498db`, paddingBottom: "10px", marginBottom: "20px" },
  userInfo: { backgroundColor: "#fff", borderRadius: "10px", padding: "20px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)", marginBottom: "30px" },
  userName: { fontSize: "22px", fontWeight: "600", color: "#2c3e50", marginBottom: "8px" },
  userDetails: { fontSize: "16px", color: "#555", lineHeight: "1.8" },
};

const Dashboard = () => {
  const [user, setUser] = useState({ username: "", email: "", mobile: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get("http://localhost:5000/api/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(response.data.user);
      } catch (err) {
        console.error("Error fetching user profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) return <p>Loading user info...</p>;

  return (
    <div style={styles.dashboardWrapper}>
      <Sidebar />

      <div style={styles.contentArea}>
        <h1 style={styles.header}>Profile Overview 📊</h1>

        <div style={styles.userInfo}>
          <p style={styles.userName}>Welcome, {user.username} 👋</p>
          <p style={styles.userDetails}>
            <strong>Email:</strong> {user.email} <br />
            <strong>Mobile:</strong> {user.mobile_number }<br/>
            <strong>Role:</strong> {user.role }

          </p>
        </div>

        <Routes>
          <Route path="categories" element={<Categories />} />
          <Route path="products" element={<Products />} />
          <Route path="users" element={<UsersList/>} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
