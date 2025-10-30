import React, { useState } from "react";
import PropTypes from 'prop-types';
import { 
    Button, 
    Modal, 
    Box, 
    Typography, 
    TextField, 
    CircularProgress, 
    Alert 
} from '@mui/material';

// Style for the MUI Modal Content (Reused from CategoryPage)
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

const UpdateCategoryComponent = ({ categoryId, initialName, onCategoryUpdated }) => {
    // State to manage the visibility of the modal
    const [open, setOpen] = useState(false);
    // State for the new category name input
    const [newName, setNewName] = useState(initialName);
    // State for loading and error handling
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleOpen = () => {
        setNewName(initialName); // Reset input to current name on open
        setError(''); // Clear previous errors
        setSuccess(''); // Clear previous success messages
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        // Important: Call the parent's function to trigger a list refresh
        // This is only called if an update was successful, handled within handleSubmit
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        // Basic client-side validation
        if (!newName.trim()) {
            setError('Category name cannot be empty.');
            return;
        }

        if (newName.trim() === initialName.trim()) {
             setError('Category name is the same as the existing name.');
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(`/api/categories/${categoryId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name: newName.trim() }),
            });

            const result = await response.json();

            if (!response.ok) {
                // The server returns error and a status code (e.g., 400, 404, 409, 500)
                setError(result.error || 'Failed to update category.');
            } else {
                // Success: Server returns status 200
                setSuccess('Category updated successfully!');
                
                // Immediately update parent component's state (e.g., refresh list)
                // This is the key difference from handleClose which is only for user action
                if(onCategoryUpdated) {
                    onCategoryUpdated(); 
                }

                // Close the modal after a short delay to show success message
                setTimeout(() => {
                    handleClose();
                }, 1000);
            }
        } catch (err) {
            setError('An unexpected network error occurred.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* The button that triggers the update modal. This would typically be an "Edit" button next to a category name. */}
            <Button size="small" variant="outlined" color="secondary" onClick={handleOpen}>
                Edit
            </Button>

            <Modal
              open={open}
              onClose={handleClose}
              aria-labelledby="update-category-modal-title"
              aria-describedby="modal-to-update-existing-category"
              closeAfterTransition
            >
              <Box sx={modalStyle} component="form" onSubmit={handleSubmit}>
                <Typography id="update-category-modal-title" variant="h5" component="h2" align="center" sx={{ mb: 3, color: '#3498db' }}>
                    Edit Category: {initialName}
                </Typography>

                {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
                {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

                <TextField
                    fullWidth
                    label="New Category Name"
                    variant="outlined"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    margin="normal"
                    required
                    disabled={loading}
                />
                
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 3 }}>
                    <Button onClick={handleClose} variant="outlined" disabled={loading}>
                        Cancel
                    </Button>
                    <Button 
                        type="submit" 
                        variant="contained" 
                        color="primary" 
                        disabled={loading || !newName.trim()}
                        endIcon={loading && <CircularProgress size={20} color="inherit" />}
                    >
                        {loading ? 'Updating...' : 'Update Category'}
                    </Button>
                </Box>
              </Box>
            </Modal>
        </>
    );
};

UpdateCategoryComponent.propTypes = {
    categoryId: PropTypes.number.isRequired,
    initialName: PropTypes.string.isRequired,
    onCategoryUpdated: PropTypes.func.isRequired,
};

export default UpdateCategoryComponent;