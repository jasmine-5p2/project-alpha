import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Typography, Card, CardMedia, CardContent, Button } from '@mui/material';

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:5000/api/v1/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) return <Typography>Loading...</Typography>;

  return (
    <Container sx={{ py: 4 }}>
      <Card>
        <CardMedia
          component="img"
          height="300"
          image={product.image || 'https://via.placeholder.com/300'}
          alt={product.name}
        />
        <CardContent>
          <Typography variant="h4">{product.name}</Typography>
          <Typography variant="body1" sx={{ my: 2 }}>{product.description}</Typography>
          <Typography variant="h5" color="primary">${product.price}</Typography>
          <Button variant="contained" sx={{ mt: 2, mr: 2 }} onClick={() => { addToCart(product); navigate('/cart'); }}>
            Add to Cart
          </Button>
          <Button variant="outlined" sx={{ mt: 2 }} onClick={() => navigate(-1)}>
            Back
          </Button>
        </CardContent>
      </Card>
    </Container>
  );
};

export default ProductDetail;
