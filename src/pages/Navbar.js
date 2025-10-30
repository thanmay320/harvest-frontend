import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Badge from "@mui/material/Badge";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [hoverLink, setHoverLink] = useState(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const navigate = useNavigate();

  // Update login status
  const updateLoginStatus = () => {
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");
    let user = null;
    try {
      user = userStr ? JSON.parse(userStr) : null;
    } catch (err) {
      console.error("Error parsing user from localStorage:", err);
      localStorage.removeItem("user");
      user = null;
    }
    setIsLoggedIn(!!token);
    setUsername(user?.username || "");
  };

  // Fetch cart count
  const updateCartCount = () => {
    const userCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartCount(userCart.length);
  };

  useEffect(() => {
    updateLoginStatus();
    updateCartCount();
  }, []);

  useEffect(() => {
    const handleStorageChange = () => {
      updateLoginStatus();
      updateCartCount();
    };
    window.addEventListener("storageChange", handleStorageChange);
    return () => window.removeEventListener("storageChange", handleStorageChange);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLogout = async () => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        await axios.post(
          "http://localhost:5000/api/logout",
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } catch (error) {
        console.error("Logout API failed:", error.response?.data || error.message);
      }
    }
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setShowProfileMenu(false);
    updateLoginStatus();
    if (isMobile) setIsOpen(false);
    navigate("/");
  };

  useEffect(() => {
    const handleResize = () => {
      const newIsMobile = window.innerWidth <= 768;
      setIsMobile(newIsMobile);
      if (!newIsMobile) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const BASE_COLOR = "#2c3e50";
  const ACCENT_COLOR = "#3498db";

  const styles = {
    navbar: {
      width: "100%",
      backgroundColor: BASE_COLOR,
      boxShadow: "0 2px 4px rgba(0, 0, 0, 0.15)",
      color: "white",
      position: "sticky",
      top: 0,
      zIndex: 100,
    },
    container: {
      maxWidth: "1200px",
      margin: "auto",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "12px 20px",
    },
    logo: {
      fontSize: "26px",
      fontWeight: "700",
      color: "white",
      textDecoration: "none",
    },
    navLinksDesktop: {
      display: isMobile ? "none" : "flex",
      gap: "30px",
      alignItems: "center",
    },
    navLinksMobile: {
      position: "fixed",
      top: 0,
      left: isOpen ? 0 : "-220px",
      width: "220px",
      height: "100vh",
      backgroundColor: BASE_COLOR,
      overflow: "hidden",
      transition: "left 0.3s ease-in-out",
      paddingTop: "70px",
      boxShadow: isOpen ? "4px 0 10px rgba(0,0,0,0.5)" : "none",
      zIndex: 99,
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
    },
    link: {
      color: "white",
      textDecoration: "none",
      fontWeight: 500,
      fontSize: isMobile ? "18px" : "16px",
      padding: isMobile ? "15px 20px" : "0",
      width: isMobile ? "100%" : "auto",
      transition: "color 0.2s ease-in-out",
    },
    hamburger: {
      display: isMobile ? "flex" : "none",
      flexDirection: "column",
      justifyContent: "space-around",
      width: "30px",
      height: "22px",
      cursor: "pointer",
      zIndex: 101,
    },
    bar: (index) => {
      const baseBar = {
        width: "100%",
        height: "3px",
        backgroundColor: "white",
        borderRadius: "10px",
        transition: "all 0.3s ease-in-out",
      };
      if (!isOpen) return baseBar;
      if (index === 1) return { ...baseBar, transform: "rotate(45deg) translate(5px, 5px)" };
      if (index === 2) return { ...baseBar, opacity: 0 };
      if (index === 3) return { ...baseBar, transform: "rotate(-45deg) translate(5px, -5px)" };
    },
    overlay: {
      display: isMobile && isOpen ? "block" : "none",
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(0,0,0,0.4)",
      zIndex: 98,
    },
    logoutButton: {
      background: "transparent",
      border: "none",
      color: "white",
      fontSize: "16px",
      cursor: "pointer",
      padding: isMobile ? "15px 20px" : "0",
      textAlign: "left",
      transition: "color 0.2s ease-in-out",
    },
    usernameText: {
      fontWeight: 500,
      marginRight: "10px",
      color: ACCENT_COLOR,
    },
    profileMenu: {
      position: "absolute",
      top: "50px",
      right: "0",
      backgroundColor: BASE_COLOR,
      border: `1px solid ${ACCENT_COLOR}`,
      borderRadius: "8px",
      display: "flex",
      flexDirection: "column",
      minWidth: "150px",
      zIndex: 200,
      overflow: "hidden",
    },
    profileMenuLink: {
      padding: "10px 15px",
      color: "white",
      textDecoration: "none",
      fontSize: "14px",
      cursor: "pointer",
      transition: "background 0.2s",
    },
    cartIcon: {
      display: "flex",
      alignItems: "center",
      gap: "5px",
      cursor: "pointer",
      color: "white",
    },
  };

  const getLinkStyle = (index) => ({
    ...styles.link,
    color: hoverLink === index ? ACCENT_COLOR : "white",
  });

  const LinkItem = ({ to, label, index, onClick }) => (
    <Link
      to={to}
      style={getLinkStyle(index)}
      onMouseEnter={() => setHoverLink(index)}
      onMouseLeave={() => setHoverLink(null)}
      onClick={isMobile ? toggleMenu : onClick}
    >
      {label}
    </Link>
  );

  const NavLinksContent = () => (
    <>
      <LinkItem to="/" label="Home" index={1} />
      <LinkItem to="/about" label="About Us" index={2} />
      <LinkItem to="/contact" label="Contact Us" index={3} />

      {!isLoggedIn ? (
        <>
          <LinkItem to="/register" label="Register" index={4} />
          <LinkItem to="/login" label="Login" index={5} />
        </>
      ) : (
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <div style={{ position: "relative", display: "flex", alignItems: "center", gap: "10px" }}>
            {/* {username && <span style={styles.usernameText}>{username}</span>} */}
            <img
              src="/profile-header.png"
              alt="Profile"
              style={{
                width: "35px",
                height: "35px",
                borderRadius: "50%",
                objectFit: "cover",
                cursor: "pointer",
                border: `2px solid ${ACCENT_COLOR}`,
              }}
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            />
            {showProfileMenu && (
              <div style={styles.profileMenu}>
                <Link
                  to="/profile"
                  style={styles.profileMenuLink}
                  onClick={() => setShowProfileMenu(false)}
                >
                  Dashboard
                </Link>
                <Link
                  to="/orders"
                  style={styles.profileMenuLink}
                  onClick={() => setShowProfileMenu(false)}
                >
                  Orders
                </Link>
                <div style={styles.profileMenuLink} onClick={handleLogout}>
                  Logout
                </div>
              </div>
            )}
          </div>

          {/* Cart Icon */}
          <div style={styles.cartIcon} onClick={() => navigate("/cart")}>
            <Badge badgeContent={cartCount} color="error">
              <ShoppingCartIcon />
            </Badge>
            <span style={{ display: isMobile ? "none" : "inline" }}>Cart</span>
          </div>
        </div>
      )}
    </>
  );

  return (
    <>
      <div style={styles.overlay} onClick={toggleMenu} />

      <nav style={styles.navbar}>
        <div style={styles.container}>
          <Link to="/" style={styles.logo} onClick={isMobile && isOpen ? toggleMenu : undefined}>
            Harvest Connect
          </Link>

          <div style={styles.navLinksDesktop}>
            <NavLinksContent />
          </div>

          <div style={styles.hamburger} onClick={toggleMenu}>
            <div style={styles.bar(1)}></div>
            <div style={styles.bar(2)}></div>
            <div style={styles.bar(3)}></div>
          </div>
        </div>
      </nav>

      <div style={styles.navLinksMobile}>
        <NavLinksContent />
      </div>
    </>
  );
};

export default NavBar;
