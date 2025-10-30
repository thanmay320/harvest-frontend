import React from "react";

const Footer = () => {
  const footerStyle = {
    backgroundColor: "#282c34",
    color: "#fff",
    textAlign: "center",
    padding: "15px 0",
  
    left: 0,
    bottom: 0,
    width: "100%",
  };

  return (
    <footer style={footerStyle}>
      <p>© {new Date().getFullYear()} Harvest Connect. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
