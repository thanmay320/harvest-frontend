import React, { useState } from "react";
// Import MUI Components
import { Button, Modal, Box, Typography } from '@mui/material';
// Import your components
import Sidebar from "../components/Sidebar";
import UsersList from "../components/UserComponent"; // Assuming this lists users


// Style for the MUI Modal Content
const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '90%',
  maxWidth: 500,
  bgcolor: 'background.paper',
  borderRadius: 2,
  boxShadow: 24,
  p: 4,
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

const UserPage = () => {
  const [showModal, setShowModal] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0); // Key to force UsersList refresh

  const handleOpen = () => setShowModal(true);

  // Close modal and refresh user list
  const handleCloseAndRefresh = () => {
    setShowModal(false);
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div style={pageStyles.pageWrapper}>
      <Sidebar />
      <div style={pageStyles.contentArea}>
        <h1 style={pageStyles.header}>User Management 👤</h1>

   

        {/* Users list component */}
        <UsersList key={refreshKey} />

        {/* Modal to create new user */}
        <Modal
          open={showModal}
          onClose={handleCloseAndRefresh}
          aria-labelledby="create-user-modal"
          aria-describedby="modal-to-create-new-user"
          closeAfterTransition
        >
          <Box sx={modalStyle}>
            <Typography variant="h5" component="h2" align="center" sx={{ mb: 2, color: '#3498db' }}>
              Create New User
            </Typography>

           
          </Box>
        </Modal>
      </div>
    </div>
  );
};

export default UserPage;
