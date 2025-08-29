import React, { useState } from 'react';
import { Container, Typography, List, ListItem, ListItemText, Button, TextField, Box } from '@mui/material';

const Cart = ({ cart, removeFromCart }) => {
  const [showCheckout, setShowCheckout] = useState(false);
  const [form, setForm] = useState({ address: '', city: '', phone: '', zip: '', country: '' });
  const [status, setStatus] = useState('');

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    setStatus('Submitting...');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token ? `Bearer ${token}` : ''
        },
        body: JSON.stringify({
          orderItems: cart.map(item => ({
            product: item._id,
            quantity: item.quantity || 1,
          })),
          shippingAddress1: form.address,
          shippingAddress2: '',
          city: form.city,
          zip: form.zip || '000000',
          country: form.country || 'India',
          phone: form.phone,
          status: 'Pending',
          user: '68aee303022902205499d06e' // Actual user ID from seed output
        }),
      });
      if (res.ok) {
        setStatus('Order placed!');
        setForm({ address: '', city: '', phone: '', zip: '', country: '' });
        setShowCheckout(false);
      } else {
        setStatus('Error placing order.');
      }
    } catch {
      setStatus('Network error.');
    }
  };

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>Shopping Cart</Typography>
      {cart.length === 0 ? (
        <Typography>Your cart is empty.</Typography>
      ) : (
        <>
          <List>
            {cart.map((item, idx) => (
              <ListItem key={idx} secondaryAction={
                <Button color="error" onClick={() => removeFromCart(item._id)}>Remove</Button>
              }>
                <ListItemText primary={item.name} secondary={`$${item.price}`} />
              </ListItem>
            ))}
          </List>
          <Typography variant="h6">Total: ${total.toFixed(2)}</Typography>
          {!showCheckout ? (
            <Button variant="contained" color="primary" sx={{ mt: 2 }} onClick={() => setShowCheckout(true)}>
              Checkout
            </Button>
          ) : (
            <Box component="form" onSubmit={handleCheckout} sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField
                label="Shipping Address"
                name="address"
                value={form.address}
                onChange={handleChange}
                required
              />
              <TextField
                label="City"
                name="city"
                value={form.city}
                onChange={handleChange}
                required
              />
              <TextField
                label="Zip Code"
                name="zip"
                value={form.zip}
                onChange={handleChange}
                required
              />
              <TextField
                label="Country"
                name="country"
                value={form.country}
                onChange={handleChange}
                required
              />
              <TextField
                label="Phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
              />
              <Button type="submit" variant="contained" color="success">
                Place Order
              </Button>
              {status && <Typography sx={{ mt: 1 }}>{status}</Typography>}
            </Box>
          )}
        </>
      )}
    </Container>
  );
};

export default Cart;
