import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  Box,
  CircularProgress,
  Button,
  TextField,
} from "@mui/material";

const ProductCard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);
  const [user, setUser] = useState(null);

  // 🔹 Load saved user from localStorage (if available)
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // 🔹 Fetch logged-in user info from backend
  useEffect(() => {
    const fetchUser = async () => {
      // ✅ Support both `access_token` and `token`
      const token =
        localStorage.getItem("access_token") || localStorage.getItem("token");

      if (!token) {
        console.warn("⚠️ No access token found in localStorage");
        return;
      }

      try {
        const res = await axios.get("http://127.0.0.1:5000/api/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        console.log("✅ Fetched user:", res.data);
        const fetchedUser = res.data.user || res.data;
        setUser(fetchedUser);
        localStorage.setItem("user", JSON.stringify(fetchedUser));
      } catch (err) {
        console.error("❌ Error fetching user:", err);
        setError("Please login to add items to cart");
      }
    };

    fetchUser();
  }, []);

  // 🔹 Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:5000/api/fetch-products");
        const fetchedProducts = Array.isArray(res.data)
          ? res.data
          : res.data?.data || [];
        setProducts(fetchedProducts);
      } catch (err) {
        console.error("❌ Error fetching products:", err);
        setError("Failed to fetch products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // 🔹 Filter products by search term
  const filteredProducts = useMemo(() => {
    if (!searchTerm) return products;
    const lower = searchTerm.toLowerCase();
    return products.filter((p) =>
      p.product_name.toLowerCase().includes(lower)
    );
  }, [products, searchTerm]);

  // 🔹 Pagination
  const paginatedProducts = filteredProducts.slice(0, visibleCount);

  const handleShowMore = () => setVisibleCount((prev) => prev + 6);

  // 🔹 Convert image from backend
  const getImageSrc = (product) => {
    if (product.image_data && product.image_mime) {
      try {
        const binary = new Uint8Array(product.image_data.data);
        let binaryStr = "";
        binary.forEach((byte) => (binaryStr += String.fromCharCode(byte)));
        return `data:${product.image_mime};base64,${btoa(binaryStr)}`;
      } catch {
        return null;
      }
    } else if (product.image) {
      return `data:image/jpeg;base64,${product.image}`;
    } else return null;
  };

  // 🔹 Add product to cart
  const handleAddToCart = (product) => {
    if (!user) {
      alert("Please login to add items to cart");
      return;
    }

    const cartKey = `cart_user_${user.id}`;
    const existingCart = JSON.parse(localStorage.getItem(cartKey)) || [];
    const index = existingCart.findIndex(
      (item) => item.product_id === product.product_id
    );

    if (index >= 0) {
      existingCart[index].quantity += 1;
    } else {
      existingCart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem(cartKey, JSON.stringify(existingCart));
    alert(`${product.product_name} added to cart!`);
  };

  // 🔹 Loading / Error / Empty states
  if (loading)
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );

  if (error && products.length === 0)
    return (
      <Typography color="error" align="center" mt={4}>
        {error}
      </Typography>
    );

  if (products.length === 0)
    return (
      <Typography align="center" mt={4}>
        No products found.
      </Typography>
    );

  // 🔹 Main UI
  return (
    <Box p={3}>
      <Typography
        variant="h3"
        align="center"
        gutterBottom
        sx={{ mb: 4, fontWeight: "bold", fontSize: "3rem" }}
      >
        Our Products
      </Typography>

      <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
        <TextField
          label="Search by product name"
          variant="outlined"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{ width: "300px" }}
          size="small"
        />
      </Box>

      <Box display="flex" justifyContent="center">
        <Grid container spacing={4} sx={{ justifyContent: "center" }}>
          {paginatedProducts.map((product) => {
            const imageSrc = getImageSrc(product);
            return (
              <Grid
                xs={12}
                sm={6}
                md={4}
                key={product.product_id}
                sx={{ display: "flex", justifyContent: "center" }}
              >
                <Card
                  sx={{
                    backgroundColor: "#fff",
                    color: "rgba(0, 0, 0, 0.87)",
                    borderRadius: 2,
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
                    overflow: "hidden",
                    height: 470,
                    width: 400,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-start",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      boxShadow: "0 8px 30px rgba(0, 0, 0, 0.2)",
                      transform: "translateY(-5px)",
                    },
                  }}
                >
                  {imageSrc ? (
                    <CardMedia
                      component="img"
                      height="220"
                      image={imageSrc}
                      alt={product.product_name}
                    />
                  ) : (
                    <Box
                      height="220px"
                      display="flex"
                      justifyContent="center"
                      alignItems="center"
                      bgcolor="#f0f0f0"
                    >
                      <Typography variant="body2" color="textSecondary">
                        No Image
                      </Typography>
                    </Box>
                  )}

                  <CardContent
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 1,
                    }}
                  >
                    <Typography
                      variant="h6"
                      gutterBottom
                      sx={{ fontSize: "1.25rem", fontWeight: "bold" }}
                    >
                      {product.product_name}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Category: {product.category_name}
                    </Typography>
                    <Typography
                      variant="body1"
                      color="primary"
                      sx={{ fontSize: "1.1rem", fontWeight: "bold" }}
                    >
                      ₹{product.price.toFixed(2)}/kg
                    </Typography>
                    <Button
                      variant="contained"
                      color="secondary"
                      sx={{
                        mt: 1,
                        backgroundColor: "#f57c00",
                        ":hover": { backgroundColor: "#e65100" },
                      }}
                      onClick={() => handleAddToCart(product)}
                    >
                      Add to Cart
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Box>

      {visibleCount < filteredProducts.length && (
        <Box mt={3} display="flex" justifyContent="center">
          <Button variant="contained" onClick={handleShowMore}>
            Show More
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default ProductCard;
