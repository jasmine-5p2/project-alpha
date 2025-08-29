
import React from 'react';
import { Box, Typography, Button, Container, Grid, Paper, Card, CardMedia, CardContent } from '@mui/material';

const bannerImg = 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80';
const bestSellers = [
  { name: 'Women Dress', price: 49.99, image: 'https://via.placeholder.com/200?text=Women+Dress' },
  { name: 'Men T-Shirt', price: 19.99, image: 'https://via.placeholder.com/200?text=Men+T-Shirt' },
  { name: 'Kids Toy', price: 14.99, image: 'https://via.placeholder.com/200?text=Kids+Toy' },
  { name: 'Men Jeans', price: 39.99, image: 'https://via.placeholder.com/200?text=Men+Jeans' },
];
const categories = [
  { name: 'Women', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80', offer: 'FLAT 50% OFF' },
  { name: 'Men', image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80', offer: 'BUY 1 AT 30% OFF\nBUY 2 AT 50% OFF' },
  { name: 'Kids', image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80', offer: 'UP TO 50% OFF' },
];
const brands = [
  { name: 'Brand 1', image: 'https://via.placeholder.com/120x80?text=Brand+1' },
  { name: 'Brand 2', image: 'https://via.placeholder.com/120x80?text=Brand+2' },
  { name: 'Brand 3', image: 'https://via.placeholder.com/120x80?text=Brand+3' },
  { name: 'Brand 4', image: 'https://via.placeholder.com/120x80?text=Brand+4' },
];

const HomePage = () => (
  <Box>
    {/* Hero Banner */}
    <Paper sx={{
      backgroundImage: `url(${bannerImg})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      minHeight: 300,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      position: 'relative',
      mb: 4
    }}>
      <Container>
        <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
          Big Sale - Up to 50% OFF
        </Typography>
        <Typography variant="h6" sx={{ mb: 3 }}>
          Apparel | Sunglasses | Watches | Perfumes | Handbags | Beauty | Accessories | Home | Footwear
        </Typography>
        <Button variant="contained" color="secondary" size="large">
          Shop Now
        </Button>
      </Container>
    </Paper>

    {/* Best Sellers */}
    <Container sx={{ mb: 5 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>Best Sellers</Typography>
      <Grid container spacing={2}>
        {bestSellers.map((item, idx) => (
          <Grid item xs={12} sm={6} md={3} key={idx}>
            <Card>
              <CardMedia component="img" height="180" image={item.image} alt={item.name} />
              <CardContent>
                <Typography variant="subtitle1" fontWeight={600}>{item.name}</Typography>
                <Typography color="primary">${item.price}</Typography>
                <Button variant="outlined" size="small" sx={{ mt: 1 }}>Add to Cart</Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>

    {/* Shop by Category */}
    <Container sx={{ mb: 5 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>Shop by Category</Typography>
      <Grid container spacing={3} justifyContent="center">
        {categories.map((cat, idx) => (
          <Grid item xs={12} sm={4} key={cat.name}>
            <Paper sx={{ p: 2, textAlign: 'center', background: '#fafafa' }}>
              <img src={cat.image} alt={cat.name} style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 8 }} />
              <Typography variant="h6" sx={{ mt: 2 }}>{cat.name}</Typography>
              <Typography color="secondary" sx={{ fontWeight: 500 }}>{cat.offer}</Typography>
              <Button variant="contained" color="primary" sx={{ mt: 2 }}>Shop Now</Button>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>

    {/* Featured Brands */}
    <Container sx={{ mb: 5 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>Featured Brands</Typography>
      <Grid container spacing={2} justifyContent="center">
        {brands.map((brand, idx) => (
          <Grid item key={brand.name}>
            <Paper sx={{ p: 2, textAlign: 'center', background: '#fff' }}>
              <img src={brand.image} alt={brand.name} style={{ width: 120, height: 80, objectFit: 'contain' }} />
              <Typography variant="subtitle2" sx={{ mt: 1 }}>{brand.name}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>
  </Box>
);

export default HomePage;
