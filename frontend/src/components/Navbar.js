
import React from 'react';
import { AppBar, Toolbar, Typography, Button, Badge, Box } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png'; // Place your logo as logo.png in assets


const Navbar = ({ cartCount, isAuth, onLogout }) => (
  <AppBar position="static">
    <Toolbar>
      <Box component={Link} to="/" sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit', flexGrow: 1 }}>
        <img src={logo} alt="Logo" style={{ height: 40, marginRight: 12 }} />
        <Typography variant="h6" sx={{ color: 'inherit', textDecoration: 'none' }}>
          E-Shop
        </Typography>
      </Box>
      <Button color="inherit" component={Link} to="/cart">
        <Badge badgeContent={cartCount} color="secondary">
          <ShoppingCartIcon />
        </Badge>
      </Button>
      {isAuth ? (
        <Button color="inherit" onClick={onLogout}>Logout</Button>
      ) : (
        <Button color="inherit" component={Link} to="/login">Login</Button>
      )}
    </Toolbar>
  </AppBar>
);

export default Navbar;
