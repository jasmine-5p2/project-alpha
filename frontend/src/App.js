
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container, Badge, Box, InputBase } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SearchIcon from '@mui/icons-material/Search';

// import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';

function App() {
  const [cart, setCart] = useState([]);
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem('token'));

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item._id !== id));
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuth(false);
  };

  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component={Link} to="/" sx={{ flexGrow: 1, color: 'inherit', textDecoration: 'none' }}>
            E-Shop
          </Typography>
          {/* Category Links */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, flexGrow: 1 }}>
            {['Men', 'Women', 'Kids', 'Beauty', 'Watches', 'Gifts', 'Brands', 'Homestop'].map((cat) => (
              <Button
                key={cat}
                color="inherit"
                sx={{ mx: 1 }}
                component={Link}
                to={`/category/${cat.toLowerCase()}`}
              >
                {cat}
              </Button>
            ))}
          </Box>
          {/* Search Bar */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', mx: 2 }}>
            <SearchIcon sx={{ mr: 1 }} />
            <InputBase placeholder="Search…" inputProps={{ 'aria-label': 'search' }} />
          </Box>
          <Button color="inherit" component={Link} to="/cart">
            <Badge badgeContent={cart.length} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          </Button>
          {isAuth ? (
            <Button color="inherit" onClick={handleLogout}>Logout</Button>
          ) : (
            <Button color="inherit" component={Link} to="/login">Login</Button>
          )}
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/:category" element={<CategoryPage />} />
          <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
          <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
