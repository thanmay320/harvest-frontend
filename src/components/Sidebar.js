import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

// 🎨 Enhanced Color Palette
const BASE_COLOR = "#282c34"; // Dark background
const ACCENT_COLOR = "#61dafb"; // Modern blue
const HOVER_COLOR = "#3c4049"; // Hover shade
const TEXT_COLOR = "#f0f0f0"; // Light text

const styles = {
  sidebar: (isOpen) => ({
    width: isOpen ? "280px" : "80px",
    backgroundColor: BASE_COLOR,
    color: TEXT_COLOR,
    paddingTop: "25px",
    boxShadow: "4px 0 10px rgba(0, 0, 0, 0.4)",
    transition: "width 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)",
    overflowX: "hidden",
    flexShrink: 0,
    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    height: "100vh",
    position: "sticky",
    top: 0,
    display: "flex",
    flexDirection: "column",
  }),

  toggleContainer: {
    padding: "15px",
    marginTop: "auto",
    borderTop: `1px solid ${HOVER_COLOR}`,
    display: "flex",
    justifyContent: "center",
  },

  toggleButton: {
    backgroundColor: ACCENT_COLOR,
    border: "none",
    cursor: "pointer",
    borderRadius: "50%",
    width: "50px",
    height: "50px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0",
    transition: "background-color 0.3s, transform 0.3s",
    marginBottom: "10px",
  },

  toggleButtonHover: {
    backgroundColor: "#91e7ff",
    transform: "scale(1.1)",
  },

  sidebarItem: {
    display: "flex",
    alignItems: "center",
    padding: "15px 25px",
    color: TEXT_COLOR,
    textDecoration: "none",
    transition: "background-color 0.2s ease, color 0.2s ease",
    gap: "20px",
    whiteSpace: "nowrap",
    borderLeft: "5px solid transparent",
    fontWeight: "500",
  },

  sidebarItemHover: {
    backgroundColor: HOVER_COLOR,
    color: ACCENT_COLOR,
    borderLeft: `5px solid ${ACCENT_COLOR}`,
  },

  icon: {
    minWidth: "24px",
    fontSize: "24px",
    lineHeight: "0",
  },
};

const Sidebar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [isButtonHovered, setIsButtonHovered] = useState(false);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // ✅ Fetch user role using the correct token key
  useEffect(() => {
    const fetchRole = async () => {
      try {
        const token = localStorage.getItem("token"); // <-- must match Login.js
        if (!token) {
          console.error("No token found. Please log in again.");
          setLoading(false);
          navigate("/login");
          return;
        }

        const response = await axios.get("http://localhost:5000/api/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setRole(response.data.user.role);
      } catch (error) {
        console.error("Error fetching profile:", error);
        if (error.response?.status === 422 || error.response?.status === 401) {
          localStorage.removeItem("token");
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchRole();
  }, [navigate]);

  const SidebarLink = ({ to, label, icon, index }) => (
    <Link
      to={to}
      style={{
        ...styles.sidebarItem,
        ...(hoveredItem === index ? styles.sidebarItemHover : {}),
      }}
      onMouseEnter={() => setHoveredItem(index)}
      onMouseLeave={() => setHoveredItem(null)}
    >
      <span style={styles.icon}>{icon}</span>
      <span
        style={{
          opacity: isSidebarOpen ? 1 : 0,
          transition: "opacity 0.3s",
        }}
      >
        {label}
      </span>
    </Link>
  );

  if (loading) return null; // Wait until role is loaded

  return (
    <div style={styles.sidebar(isSidebarOpen)}>
      {/* Sidebar Links */}
      <div style={{ marginBottom: "auto" }}>
        <SidebarLink to="/profile" label="Profile" index={1} />

        {/* ✅ If role is 'user' → show category, product, and users */}
        {role === "admin" && (
          <>
            <SidebarLink to="/category" label="Manage Categories" index={2} />
            <SidebarLink to="/products" label="Manage Products" index={3} />
            <SidebarLink to="/users" label="Users" index={4} />
          </>
        )}

        {/* ✅ Example: If role is 'admin', show different options */}
       
      </div>

      {/* Toggle Button */}
      <div style={styles.toggleContainer}>
        <button
          style={{
            ...styles.toggleButton,
            ...(isButtonHovered ? styles.toggleButtonHover : {}),
          }}
          onClick={toggleSidebar}
          onMouseEnter={() => setIsButtonHovered(true)}
          onMouseLeave={() => setIsButtonHovered(false)}
          title={isSidebarOpen ? "Collapse Sidebar" : "Expand Sidebar"}
        >
          <svg
            style={{
              transform: isSidebarOpen ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.3s ease",
              width: "24px",
              height: "24px",
            }}
            viewBox="0 0 24 24"
            fill="none"
            stroke={BASE_COLOR}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
