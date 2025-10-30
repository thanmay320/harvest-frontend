import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,        // For container and layout
  Typography, // For titles
  TextField,  // For text inputs and select dropdown
  Button,     // For submit and image upload buttons
  MenuItem,   // For select options
  CircularProgress, // For loading indicator on button
  Alert       // For error messages
} from "@mui/material";

// Accept onProductCreated as a prop
const CreateProductComponent = ({ onProductCreated }) => { 
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [categories, setCategories] = useState([]);
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState("");

  // Fetch categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      setIsCategoriesLoading(true);
      setCategoriesError("");
      try {
        const res = await axios.get("http://localhost:5000/api/categories");
        setCategories(res.data.data || []);
      } catch (err) {
        console.error("Error fetching categories:", err);
        setCategoriesError("Failed to load categories.");
      } finally {
        setIsCategoriesLoading(false);
      }
    };
    fetchCategories();
  }, []);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Clear previous errors
    setIsSubmitting(true); 

    if (!productName || !price || !categoryId) {
      setError("Please fill all required fields");
      setIsSubmitting(false);
      return;
    }

    const formData = new FormData();
    formData.append("product_name", productName);
    formData.append("price", price);
    formData.append("category_id", categoryId);
    if (image) formData.append("image", image);

    try {
      const res = await axios.post("http://localhost:5000/api/create-product", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // SUCCESS: Call the parent callback to close the modal and refresh the list
      if (onProductCreated) {
          onProductCreated(res.data.message || "Product created successfully!");
      }
      
      // Clear local form state
      setProductName("");
      setPrice("");
      setCategoryId("");
      setImage(null);
      
    } catch (err) {
      const msg =
        err.response?.data?.error ||
        err.message ||
        "Something went wrong while creating product.";
      setError(msg);
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    // Replaced div with Box for MUI styling capabilities
    <Box sx={styles.container}>
      <Typography variant="h6" sx={styles.title}>Create Product</Typography>
      
      {categoriesError && <Alert severity="error" sx={{ mb: 2 }}>{categoriesError}</Alert>}
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <form onSubmit={handleSubmit}>
        <TextField
          label="Product Name"
          name="product_name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          fullWidth
          margin="normal"
          required
        />

        <TextField
          label="Price (₹)"
          name="price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          fullWidth
          margin="normal"
          required
        />

        <TextField
          select
          label="Category"
          name="category_id"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          fullWidth
          margin="normal"
          required
          disabled={isCategoriesLoading || categories.length === 0} // Disable if loading or no categories
          helperText={isCategoriesLoading ? "Loading categories..." : (categories.length === 0 ? "No categories available" : "")}
        >
          {isCategoriesLoading ? (
            <MenuItem disabled>
              <CircularProgress size={20} sx={{ mr: 1 }} /> Loading...
            </MenuItem>
          ) : (
            categories.map((cat) => (
              <MenuItem key={cat.category_id} value={cat.category_id}>
                {cat.category_name}
              </MenuItem>
            ))
          )}
        </TextField>

        <Button 
          variant="outlined" 
          component="label" 
          fullWidth 
          sx={{ mt: 2 }}
        >
          {image ? `Selected: ${image.name}` : "Upload Image"}
          <input type="file" hidden onChange={(e) => setImage(e.target.files[0])} />
        </Button>

        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
          <Button 
            variant="contained" 
            color="primary" 
            type="submit" 
            disabled={isSubmitting}
          >
            {isSubmitting ? <CircularProgress size={24} color="inherit" /> : "Create Product"}
          </Button>
        </Box>
      </form>
    </Box>
  );
};

// 🎨 Inline Styles (Adjusted for MUI components)
const styles = {
  container: {
    maxWidth: "450px",
    margin: "0 auto", 
    padding: "20px",
    borderRadius: "10px",
    backgroundColor: "#f8f9fa",
    // Box shadow will be inherited from the modal content wrapper in ProductPage
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },
};

export default CreateProductComponent;