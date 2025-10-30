import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './pages/Navbar';
import Dashboard from './pages/Dashboard';
import CategoryPage from './pages/CategoryPage';
import ProductPage from './pages/ProductPage';
import Homepage from './pages/HomePage';
import Footer from './pages/Footer';
import AboutUs from './pages/AboutUsPage';
import Contact from './pages/ContactPage';
import Login from './pages/Login';
import Register from './pages/Register';
import UserPage from './pages/UsersPage';
import CartPage from './pages/CartPage';

function App() {
  return (
    <Router>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh'  // ensures the container fills the viewport
      }}>
        <NavBar />
        
        <div style={{ flex: 1 }}> {/* This makes the content grow */}
          <Routes>
            <Route path='/' element={<Homepage />} />
            <Route path='/about' element={<AboutUs />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/category' element={<CategoryPage />} />
            <Route path="/profile" element={<Dashboard />} />
            <Route path='/products' element={<ProductPage />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/users" element={<UserPage />} />
             <Route path="/cart" element={<CartPage />} />
          </Routes>
        </div>

        <Footer /> {/* Footer will now stay at the bottom */}
      </div>
    </Router>
  );
}

export default App;
