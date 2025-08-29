import React, { useState, useEffect } from "react";
import axios from "axios";
import Button from "@mui/material/Button";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectCoverflow, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { Container, Typography, Rating, Dialog, DialogContent, DialogTitle, IconButton, Grid } from "@mui/material";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [likedProducts, setLikedProducts] = useState({});
  const [sparkleIndex, setSparkleIndex] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/v1/products?limit=8")
      .then(res => setProducts(res.data))
      .catch(() => setProducts([]));
    axios.get("http://localhost:5000/api/v1/categories")
      .then(res => setCategories(res.data))
      .catch(() => setCategories([]));
    setBrands([
      { name: "Brand 1", image: "https://via.placeholder.com/120x80?text=Brand+1" },
      { name: "Brand 2", image: "https://via.placeholder.com/120x80?text=Brand+2" },
      { name: "Brand 3", image: "https://via.placeholder.com/120x80?text=Brand+3" },
      { name: "Brand 4", image: "https://via.placeholder.com/120x80?text=Brand+4" },
    ]);
  }, []);

  const handleOpen = (product) => {
    setSelectedProduct(product);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedProduct(null);
  };

  const toggleLike = (index) => {
    setLikedProducts((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
    setSparkleIndex(index);
    setTimeout(() => setSparkleIndex(null), 600);
  };

  return (
    <>
      {/* Hero Banner */}
      <div style={{ background: "#eee", padding: "2rem 0", textAlign: "center" }}>
        <Typography variant="h3" fontWeight={700}>Big Sale - Up to 50% OFF</Typography>
        <Typography variant="h6" sx={{ mb: 3 }}>
          Apparel | Sunglasses | Watches | Perfumes | Handbags | Beauty | Accessories | Home | Footwear
        </Typography>
        <Button variant="contained" color="secondary" size="large">Shop Now</Button>
      </div>

      {/* Best Sellers Carousel */}
      <Container sx={{ my: 5 }}>
        <Typography variant="h5" fontWeight={600} mb={2}>Best Sellers</Typography>
        <Swiper
          slidesPerView={4}
          spaceBetween={20}
          navigation={true}
          grabCursor={true}
          modules={[Navigation]}
        >
          {products.map((product, index) => (
            <SwiperSlide key={product._id || index}>
              <div style={{ position: "relative", cursor: "pointer" }}>
                <IconButton
                  onClick={() => handleOpen(product)}
                  style={{ position: "absolute", top: 8, left: 8, color: "black", zIndex: 10 }}
                  aria-label="Fullscreen"
                  size="small"
                >
                  <FullscreenIcon fontSize="small" />
                </IconButton>
                <IconButton
                  onClick={() => toggleLike(index)}
                  className={sparkleIndex === index ? "sparkle" : ""}
                  style={{ position: "absolute", top: 8, right: 8, color: likedProducts[index] ? "red" : "gray", zIndex: 10 }}
                  aria-label={likedProducts[index] ? "Unlike" : "Like"}
                  size="small"
                >
                  {likedProducts[index] ? <AiFillHeart size={20} /> : <AiOutlineHeart size={20} />}
                </IconButton>
                <div onClick={() => handleOpen(product)} style={{ paddingTop: "30px" }}>
                  <div>
                    <img src={product.image} alt={product.name} style={{ width: "100%", height: 180, objectFit: "cover" }} />
                  </div>
                  <div style={{ marginTop: "5px" }}>
                    <Rating value={product.rating || 4} precision={0.5} readOnly size="small" />
                  </div>
                  <p style={{ fontWeight: "bold", margin: "5px 0 0" }}>{product.price}</p>
                  <p style={{ color: "#555", marginTop: "4px" }}>{product.description}</p>
                </div>
                <Button
                  variant={likedProducts[index] ? "contained" : "outlined"}
                  size="small"
                  color="error"
                  onClick={() => toggleLike(index)}
                  style={{ marginTop: "8px" }}
                >
                  {likedProducts[index] ? "Liked ❤️" : "Like ♡"}
                </Button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>

      {/* Product Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="md">
        <DialogTitle>{selectedProduct?.name}</DialogTitle>
        <DialogContent>
          <img src={selectedProduct?.image} alt={selectedProduct?.name} style={{ width: "100%", marginBottom: "10px" }} />
          <p><strong>Price:</strong> {selectedProduct?.price}</p>
          <p><strong>Description:</strong> {selectedProduct?.description}</p>
          <Rating value={selectedProduct?.rating || 4} precision={0.5} readOnly size="medium" />
          <Button variant="contained" color="primary" fullWidth style={{ marginTop: "20px" }}>Buy Now</Button>
        </DialogContent>
      </Dialog>

      {/* Shop by Category */}
      <Container sx={{ my: 5 }}>
        <Typography variant="h5" fontWeight={600} mb={2}>Shop by Category</Typography>
        <Grid container spacing={3} justifyContent="center">
          {categories.map((cat) => (
            <Grid item xs={12} sm={4} key={cat._id}>
              <div style={{ textAlign: "center", background: "#fafafa", borderRadius: 8, padding: 16 }}>
                <img src={cat.icon || "https://via.placeholder.com/200"} alt={cat.name} style={{ width: "100%", height: 180, objectFit: "cover", borderRadius: 8 }} />
                <Typography variant="h6" sx={{ mt: 2 }}>{cat.name}</Typography>
                <Button variant="contained" color="primary" sx={{ mt: 2 }}>Shop Now</Button>
              </div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Featured Brands */}
      <Container sx={{ my: 5 }}>
        <Typography variant="h5" fontWeight={600} mb={2}>Featured Brands</Typography>
        <Swiper
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={"auto"}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          coverflowEffect={{
            rotate: 30,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          pagination={{ clickable: true }}
          modules={[EffectCoverflow, Pagination, Autoplay]}
        >
          {brands.map((brand, index) => (
            <SwiperSlide key={index} style={{ width: "310px" }}>
              <div style={{ borderRadius: "10px", overflow: "hidden", background: "#fff", padding: "10px" }}>
                <img src={brand.image} alt={brand.name} style={{ width: "100%", height: "auto" }} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </>
  );
};

export default Home;
