import React, { useState } from "react";
// Import MUI Components
import { Button, Modal, Box, Typography } from '@mui/material';
// Assuming these components exist in the specified path
import Sidebar from "../components/Sidebar";
import CreateCategoryComponent from "../components/CreateCategoryComponent";
import FetchCategoryComponent from "../components/FetchCategoryComponent";

// Style for the MUI Modal Content
const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '90%',
  maxWidth: 500, // Use number for maxWidth in MUI style
  bgcolor: 'background.paper',
  borderRadius: 2,
  boxShadow: 24,
  p: 4, // Padding
  maxHeight: '90vh',
  overflowY: 'auto',
};

const pageStyles = {
    pageWrapper: {
        display: "flex",
        minHeight: "100vh",
    },
    contentArea: {
        flexGrow: 1,
        padding: "40px 20px",
        backgroundColor: "#f4f7f6",
    },
    header: {
        color: "#2c3e50",
        borderBottom: `2px solid #3498db`,
        paddingBottom: "10px",
        marginBottom: "30px",
    },
};


const CategoryPage = () => {
  const [showModal, setShowModal] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0); // Key to force FetchComponent refresh

  const handleOpen = () => setShowModal(true);
  
  // Closes the modal AND triggers a refresh of the category list
  const handleCloseAndRefresh = () => {
    setShowModal(false);
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div style={pageStyles.pageWrapper}>
      <Sidebar />
      <div style={pageStyles.contentArea}>
        <h1 style={pageStyles.header}>Category Management 🏷️</h1>

        {/* MUI Button for 'Create Category' */}
        <Button 
            variant="contained" 
            color="primary" 
            onClick={handleOpen}
            sx={{ marginBottom: 3 }} // MUI's style prop for custom CSS
        >
            Create Category
        </Button>

        {/* Fetch Category List - Key change ensures refresh when new category is created */}
        <FetchCategoryComponent key={refreshKey} />

        {/* MUI Modal Popup */}
        <Modal
          open={showModal}
          onClose={handleCloseAndRefresh}
          aria-labelledby="create-category-modal"
          aria-describedby="modal-to-create-new-category"
          closeAfterTransition
        >
          <Box sx={modalStyle}>
            {/* Title */}
            <Typography variant="h5" component="h2" align="center" sx={{ mb: 2, color: '#3498db' }}>
                Create New Category
            </Typography>

            {/* CreateCategoryComponent is now inside the MUI Box */}
            <CreateCategoryComponent onCategoryCreated={handleCloseAndRefresh} />
          </Box>
        </Modal>
      </div>
    </div>
  );
};

export default CategoryPage;