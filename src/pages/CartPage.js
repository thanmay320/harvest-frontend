import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  TextField,
  Button,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

const CartPage = () => {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  // Load cart from localStorage for logged-in user
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return;

    const cartKey = `cart_user_${user.id}`;
    const storedCart = JSON.parse(localStorage.getItem(cartKey)) || [];
    setCart(storedCart);
  }, []);

  // Calculate total whenever cart changes
  useEffect(() => {
    const sum = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setTotal(sum);
  }, [cart]);

  const updateCart = (updatedCart) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return;

    const cartKey = `cart_user_${user.id}`;
    localStorage.setItem(cartKey, JSON.stringify(updatedCart));
    setCart(updatedCart);
  };

  const handleQuantityChange = (index, quantity) => {
    const updatedCart = [...cart];
    if (quantity < 1) quantity = 1;
    updatedCart[index].quantity = quantity;
    updateCart(updatedCart);
  };

  const handleRemove = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    updateCart(updatedCart);
  };

  if (!cart.length)
    return (
      <Typography align="center" mt={4}>
        Your cart is empty.
      </Typography>
    );

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom textAlign="center">
        Your Cart
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Product</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Price (₹/kg)</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Subtotal (₹)</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {cart.map((item, index) => (
              <TableRow key={item.product_id}>
                <TableCell>{item.product_name}</TableCell>
                <TableCell>{item.category_name}</TableCell>
                <TableCell>{item.price.toFixed(2)}</TableCell>
                <TableCell>
                  <TextField
                    type="number"
                    size="small"
                    value={item.quantity}
                    onChange={(e) => handleQuantityChange(index, parseInt(e.target.value))}
                    sx={{ width: "70px" }}
                  />
                </TableCell>
                <TableCell>{(item.price * item.quantity).toFixed(2)}</TableCell>
                <TableCell>
                  <IconButton color="error" onClick={() => handleRemove(index)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            <TableRow>
              <TableCell colSpan={4} align="right">
                <Typography variant="h6">Total:</Typography>
              </TableCell>
              <TableCell colSpan={2}>
                <Typography variant="h6">₹{total.toFixed(2)}</Typography>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      <Box mt={3} display="flex" justifyContent="flex-end">
        <Button variant="contained" color="primary">
          Proceed to Checkout
        </Button>
      </Box>
    </Box>
  );
};

export default CartPage;
