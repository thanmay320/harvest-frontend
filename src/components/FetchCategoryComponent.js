import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper,
  CircularProgress,
  Alert,
  Button,
  Box,
  Typography,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  TablePagination,
  InputAdornment, 
} from '@mui/material';
import { Delete, Edit, Search } from '@mui/icons-material'; 

const FetchCategoryComponent = ({ refreshTrigger }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [editLoading, setEditLoading] = useState(null);

  // Search state
  const [searchTerm, setSearchTerm] = useState(''); 

  // Pagination state
  const [page, setPage] = useState(0); 
  const [rowsPerPage, setRowsPerPage] = useState(5); 

  // Dialog state
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [newCategoryName, setNewCategoryName] = useState('');

  useEffect(() => {
    fetchCategories();
  }, [refreshTrigger]);

  // Reset page to 0 when search term changes
  useEffect(() => {
    setPage(0);
  }, [searchTerm]);

  const fetchCategories = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get('http://localhost:5000/api/categories');
      setCategories(Array.isArray(response.data.data) ? response.data.data : []);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch categories.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (category_id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) return;

    try {
      setDeleteLoading(category_id);
      await axios.delete(`http://localhost:5000/api/categories/${category_id}`);
      setCategories(categories.filter((cat) => cat.category_id !== category_id));
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete category.');
    } finally {
      setDeleteLoading(null);
    }
  };

  const handleOpenEditDialog = (category) => {
    setSelectedCategory(category);
    setNewCategoryName(category.category_name);
    setOpenEditDialog(true);
  };

  const handleCloseEditDialog = () => {
    setOpenEditDialog(false);
    setSelectedCategory(null);
    setNewCategoryName('');
  };

  const handleEditSubmit = async () => {
    if (!newCategoryName.trim()) return;
    try {
      setEditLoading(selectedCategory.category_id);
      const response = await axios.put(
        `http://localhost:5000/api/categories/${selectedCategory.category_id}`,
        { name: newCategoryName.trim() }
      );

      setCategories(
        categories.map((cat) =>
          cat.category_id === selectedCategory.category_id
            ? { ...cat, category_name: response.data.data.category_name }
            : cat
        )
      );
      handleCloseEditDialog();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update category.');
    } finally {
      setEditLoading(null);
    }
  };

  // Pagination handlers
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // --- Filtering Logic ---
  const filteredCategories = categories.filter((category) =>
    category.category_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Slice categories for current page
  const paginatedCategories = filteredCategories.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );
  // -----------------------

  return (
    <Box sx={{ mt: 3 }}>
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
          <CircularProgress />
          <Typography sx={{ ml: 2 }}>Loading categories...</Typography>
        </Box>
      )}

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {!loading && !error && categories.length === 0 && (
        <Alert severity="info">No categories found.</Alert>
      )}

      {!loading && !error && categories.length > 0 && (
        <Paper elevation={3}>
          {/* Search Input - Modified for smaller and centered design */}
          <Box 
            sx={{ 
              p: 2, 
              display: 'flex', 
              justifyContent: 'center' // This centers the content
            }}
          >
            <TextField
              label="Search Category Name"
              variant="outlined"
              size="small"
              // Removed fullWidth and added a fixed width
              sx={{ width: { xs: '100%', sm: '400px' } }} // Responsive width
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
          </Box>
          {/* End Search Input */}

          {/* Conditional rendering for no search results */}
          {filteredCategories.length === 0 && searchTerm !== '' ? (
            <Alert severity="warning" sx={{ m: 2 }}>
              No categories match your search term.
            </Alert>
          ) : (
            <TableContainer>
              <Table sx={{ minWidth: 500 }} aria-label="category table">
                <TableHead>
                  <TableRow sx={{ bgcolor: '#3498db' }}>
                    <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>S.No.</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Name</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginatedCategories.map((cat, index) => (
                    <TableRow
                      key={cat.category_id}
                      sx={{ '&:nth-of-type(odd)': { backgroundColor: 'action.hover' } }}
                    >
                      <TableCell>{page * rowsPerPage + index + 1}</TableCell>
                      <TableCell>{cat.category_name}</TableCell>
                      <TableCell>
                        <Tooltip title="Edit Category" arrow>
                          <IconButton
                            color="primary"
                            onClick={() => handleOpenEditDialog(cat)}
                            disabled={editLoading === cat.category_id}
                          >
                            <Edit />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Delete Category" arrow>
                          <IconButton
                            color="error"
                            onClick={() => handleDelete(cat.category_id)}
                            disabled={deleteLoading === cat.category_id}
                          >
                            {deleteLoading === cat.category_id ? (
                              <CircularProgress size={22} color="error" />
                            ) : (
                              <Delete />
                            )}
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          {/* Pagination Component */}
          {filteredCategories.length > 0 && (
            <TablePagination
              component="div"
              count={filteredCategories.length} 
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              rowsPerPageOptions={[5, 10, 25]}
            />
          )}
        </Paper>
      )}

      {/* --- Edit Dialog --- */}
      <Dialog open={openEditDialog} onClose={handleCloseEditDialog}>
        <DialogTitle>Edit Category</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Category Name *"
            fullWidth
            required
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseEditDialog}>Cancel</Button>
          <Button
            onClick={handleEditSubmit}
            disabled={editLoading === selectedCategory?.category_id || !newCategoryName.trim()}
          >
            {editLoading === selectedCategory?.category_id ? (
              <CircularProgress size={22} />
            ) : (
              'Update'
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default FetchCategoryComponent;