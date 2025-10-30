import React, { useState } from "react";
import axios from "axios";
// Import MUI Components
import { TextField, Button, Box, Alert, Typography } from '@mui/material';

// The component now accepts onCategoryCreated prop
const CreateCategoryComponent = ({ onCategoryCreated }) => {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    if (!name.trim()) {
        setError("Category name cannot be empty.");
        setLoading(false);
        return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/create-category",
        { name }
      );
      
      setMessage(response.data.message || "Category created successfully!");
      setName("");
      
      // Call the callback function passed from the parent (CategoryPage)
      // This will close the modal AND trigger a refresh of the list.
      if (onCategoryCreated) {
          setTimeout(() => {
              onCategoryCreated();
          }, 500); // Wait a moment to display success message
      }

    } catch (err) {
      if (err.response) {
        setError(err.response.data.error || "Something went wrong during creation.");
      } else if (err.request) {
        setError("No response from server.");
      } else {
        setError("Error: " + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  // The component is designed to be used inside a modal, 
  // so the wrapper/sidebar/header styles are removed.
  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      
      {/* Input Field (MUI TextField) */}
      <TextField
        label="Category Name"
        variant="outlined"
        fullWidth
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      
      {/* Submit Button (MUI Button) */}
      <Button 
        type="submit" 
        variant="contained" 
        color="primary" 
        fullWidth
        disabled={loading}
      >
        {loading ? 'Creating...' : 'Create Category'}
      </Button>

      {/* Messages (MUI Alert) */}
      {message && (
        <Alert severity="success" sx={{ mt: 1 }}>{message}</Alert>
      )}
      {error && (
        <Alert severity="error" sx={{ mt: 1 }}>{error}</Alert>
      )}
    </Box>
  );
};

export default CreateCategoryComponent;