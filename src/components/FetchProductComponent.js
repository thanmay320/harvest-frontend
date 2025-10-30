import React, { useEffect, useState, useCallback, useMemo } from "react";
import axios from "axios";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Typography,
  Alert,
  Box,
  IconButton,
  Tooltip,
  Modal,
  TextField, // Used for search input
  Button,
  MenuItem,
  TablePagination,
} from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";

const FetchProductComponent = ({ refreshTrigger }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState([]);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [formData, setFormData] = useState({
    product_name: "",
    price: "",
    category_id: "",
    image: null,
  });

  // 🔎 Search State
  const [searchTerm, setSearchTerm] = useState("");

  // Pagination state (Note: Since fetchProducts is not using limit/offset, 
  // this is currently client-side pagination)
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Fetch categories (unchanged)
  const fetchCategories = useCallback(async () => {
    try {
      const response = await axios.get("http://127.0.0.1:5000/api/categories");
      if (response.data && response.data.data) {
        setCategories(response.data.data);
      }
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  }, []);

  // Fetch all products (unchanged from your original local pagination version)
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      // NOTE: This endpoint fetches ALL products, enabling local search/pagination
      const response = await axios.get("http://127.0.0.1:5000/api/fetch-products");
      // Use defensive coding (optional chaining/nullish coalescing) to prevent errors
      const fetchedProducts = response.data?.data || []; 
      setProducts(fetchedProducts);
    } catch (err) {
      console.error("Error fetching products:", err);
      setProducts([]);
      setError(err.response?.data?.error || "Failed to fetch products");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [fetchProducts, fetchCategories, refreshTrigger]);

  // -----------------------------------------------------
  // 🔎 Search and Filter Logic (Local Filtering)
  // -----------------------------------------------------
  const filteredProducts = useMemo(() => {
    setPage(0); // Reset page to 0 whenever the filter/search term changes
    if (!searchTerm) {
      return products;
    }
    
    const lowerCaseSearch = searchTerm.toLowerCase();
    
    return products.filter((product) => 
      product.product_name.toLowerCase().includes(lowerCaseSearch)
    );
  }, [products, searchTerm]);

  // -----------------------------------------------------

  // Pagination handlers
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Delete product (unchanged)
  const handleDelete = async (productId) => {
    if (window.confirm(`Are you sure you want to delete product ${productId}?`)) {
      try {
        const response = await axios.delete(`http://127.0.0.1:5000/api/delete-product/${productId}`);
        alert(response.data.message);
        fetchProducts();
      } catch (err) {
        console.error("Error deleting product:", err);
        alert(err.response?.data?.error || "Failed to delete product");
      }
    }
  };

  // Open edit modal (unchanged)
  const handleEdit = (product) => {
    setEditProduct(product);
    setFormData({
      product_name: product.product_name,
      price: product.price,
      category_id: product.category_id,
      image: null,
    });
    setEditModalOpen(true);
  };

  // Handle form input change (unchanged)
  const handleFormChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Submit edit form (unchanged)
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!editProduct) return;

    const data = new FormData();
    data.append("product_name", formData.product_name);
    data.append("price", formData.price);
    data.append("category_id", formData.category_id);
    if (formData.image) data.append("image", formData.image);

    try {
      const response = await axios.put(
        `http://127.0.0.1:5000/api/update-product/${editProduct.product_id}`,
        data,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      alert(response.data.message);
      setEditModalOpen(false);
      setEditProduct(null);
      fetchProducts();
    } catch (err) {
      console.error("Error updating product:", err);
      alert(err.response?.data?.error || "Failed to update product");
    }
  };


  // Loading/Error checks
  if (loading) return <Box display="flex" justifyContent="center" mt={4}><CircularProgress /></Box>;
  if (error) return <Box display="flex" justifyContent="center" mt={4}><Alert severity="error">{error}</Alert></Box>;
  
  // Check against the original products array for the initial 'no products' message
  if (products.length === 0 && !loading) return <Box display="flex" justifyContent="center" mt={4}><Alert severity="info">No products found. Start by creating one!</Alert></Box>;


  // Get products for the current page after filtering
  const paginatedProducts = filteredProducts.slice(
    page * rowsPerPage, 
    page * rowsPerPage + rowsPerPage
  );


  return (
    <Box mt={3}>
      <Typography variant="h5" gutterBottom>Product List</Typography>

      {/* 🔎 Search Input */}
       <Box mb={2} sx={{ 
          // Set the maximum width of the container holding the search bar
          maxWidth: 500, 
          // Optional: Add some margin to center it, or keep it left-aligned
          // mx: 'auto' 
        }}>
        <TextField
          label="Search by Product Name"
          variant="outlined"
          fullWidth
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          
        />
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: "#1976d2" }}>
            <TableRow>
              <TableCell sx={{ color: "white", fontWeight: 'bold' }}>ID</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 'bold' }}>Product Name</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 'bold' }}>Price</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 'bold' }}>Category Name</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 'bold' }}>Image</TableCell>
              <TableCell sx={{ color: "white", fontWeight: 'bold' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedProducts.length > 0 ? (
              paginatedProducts.map((product) => (
                <TableRow key={product.product_id} sx={{ '&:nth-of-type(odd)': { backgroundColor: 'action.hover' } }}>
                  <TableCell>{product.product_id}</TableCell>
                  <TableCell>{product.product_name}</TableCell>
                  {/* Corrected the currency symbol from 'â‚¹' to '₹' (Indian Rupee) */}
                  <TableCell>₹{product.price}</TableCell> 
                  <TableCell>{product.category_name}</TableCell>
                  <TableCell>
                    {product.image ? (
                      <img
                        src={`data:image/jpeg;base64,${product.image}`}
                        alt={product.product_name}
                        width="60"
                        height="60"
                        style={{ borderRadius: "8px", objectFit: "cover" }}
                      />
                    ) : (<Typography variant="body2" color="textSecondary">No Image</Typography>)}
                  </TableCell>
                  <TableCell>
                    <Tooltip title="Edit Product">
                      <IconButton color="primary" size="small" onClick={() => handleEdit(product)}><Edit fontSize="small" /></IconButton>
                    </Tooltip>
                    <Tooltip title="Delete Product">
                      <IconButton color="error" size="small" onClick={() => handleDelete(product.product_id)}><Delete fontSize="small" /></IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} sx={{ textAlign: 'center' }}>
                  <Typography variant="subtitle1" color="textSecondary">No products match your search term.</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <TablePagination
        component="div"
        // The count is now the length of the FILTERED array
        count={filteredProducts.length} 
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 20]}
      />

      {/* Edit Modal (unchanged) */}
      <Modal open={editModalOpen} onClose={() => setEditModalOpen(false)}>
        <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 400, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 24, p: 4 }}>
          <Typography variant="h6" mb={2}>Edit Product: {editProduct?.product_name}</Typography>
          <form onSubmit={handleFormSubmit}>
            <TextField label="Product Name" name="product_name" value={formData.product_name} onChange={handleFormChange} fullWidth margin="normal" required />
            <TextField label="Price" name="price" type="number" value={String(formData.price)} onChange={handleFormChange} fullWidth margin="normal" required />
            <TextField select label="Category" name="category_id" value={formData.category_id || ''} onChange={handleFormChange} fullWidth margin="normal" required>
              {categories.map((cat) => (<MenuItem key={cat.category_id} value={String(cat.category_id)}>{cat.category_name}</MenuItem>))}
            </TextField>
            <Button variant="outlined" component="label" fullWidth sx={{ mt: 2 }}>
              {formData.image ? `Selected: ${formData.image.name}` : "Upload New Image"}
              <input type="file" name="image" hidden onChange={handleFormChange} />
            </Button>
            <Box mt={3} display="flex" justifyContent="flex-end">
              <Button onClick={() => setEditModalOpen(false)} sx={{ mr: 1 }}>Cancel</Button>
              <Button variant="contained" color="primary" type="submit">Save Changes</Button>
            </Box>
          </form>
        </Box>
      </Modal>
    </Box>
  );
};

export default FetchProductComponent;