import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import CreateProductComponent from "../components/CreateProductComponent";
import FetchProductComponent from "../components/FetchProductComponent";
import { Box, Typography, Button, Alert } from '@mui/material'; // Using MUI components

const ProductPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0); 
  const [successMessage, setSuccessMessage] = useState("");

  const toggleForm = () => {
    setShowForm((prev) => !prev);
    setSuccessMessage(""); 
  };

  const handleProductCreated = (message) => {
    // Increment the trigger to force FetchProductComponent to re-run its useEffect
    setRefreshTrigger((prev) => prev + 1); 
    setSuccessMessage(message); 
    setShowForm(false); // Close the form
    setTimeout(() => setSuccessMessage(""), 5000); // Clear message after 5 seconds
  };

  return (
    <Box sx={styles.pageWrapper}>
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <Box sx={styles.contentArea}>
        <Typography variant="h4" sx={styles.title}>Products</Typography>

        <Button 
          variant="contained" 
          onClick={toggleForm} 
          sx={{ ...styles.button, mb: 3 }} // Apply button style and margin
        >
          {showForm ? "Close Form" : "Create Product"}
        </Button>
        
        {/* Success Message Alert */}
        {successMessage && (
            <Alert severity="success" sx={{ mb: 2 }}>
                {successMessage}
            </Alert>
        )}

        {/* Conditionally render the product form */}
        {showForm && (
          <Box sx={styles.modalOverlay}>
            <Box sx={styles.modalContent}>
              <button onClick={toggleForm} style={styles.closeButton}>
                &times; 
              </button>
              <CreateProductComponent onProductCreated={handleProductCreated} /> 
            </Box>
          </Box>
        )}

        {/* Product List */}
        <FetchProductComponent refreshTrigger={refreshTrigger} /> 
      </Box>
    </Box>
  );
};

// 🎨 Styles (Converted to MUI format where possible, but kept the core structure)
const styles = {
  pageWrapper: {
    display: "flex",
    minHeight: "100vh",
  },
  contentArea: {
    flexGrow: 1,
    padding: "30px",
    backgroundColor: "#f4f6f8",
    position: "relative",
  },
  title: {
    fontSize: "28px",
    fontWeight: "600",
    marginBottom: "20px",
  },
  button: {
    backgroundColor: "#007bff",
    color: "white",
    '&:hover': {
        backgroundColor: '#0056b3',
    }
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: "10px",
    padding: "20px",
    width: "500px",
    position: "relative",
    boxShadow: "0 0 15px rgba(0, 0, 0, 0.2)",
    maxHeight: "90vh", 
    overflowY: "auto",
  },
  closeButton: {
    position: "absolute",
    top: "10px",
    right: "15px",
    background: "none",
    border: "none",
    fontSize: "28px", 
    cursor: "pointer",
    lineHeight: 1,
  },
};

export default ProductPage;