const mongoose = require('mongoose');
const { Category } = require('./models/category');
const { Product } = require('./models/product');
const { User } = require('./models/user');

const MONGO_URI = process.env.CONNECTION_STRING || 'mongodb://admin:password@localhost:27017/eshop-database?authSource=admin';

const categoriesData = [
  { name: 'Men', icon: 'fa fa-male', color: '#1976d2' },
  { name: 'Women', icon: 'fa fa-female', color: '#e91e63' },
  { name: 'Kids', icon: 'fa fa-child', color: '#ff9800' },
  { name: 'Beauty', icon: 'fa fa-magic', color: '#9c27b0' },
  { name: 'Watches', icon: 'fa fa-clock-o', color: '#607d8b' },
  { name: 'Gifts', icon: 'fa fa-gift', color: '#4caf50' },
  { name: 'Brands', icon: 'fa fa-star', color: '#ffc107' },
  { name: 'Homestop', icon: 'fa fa-home', color: '#795548' }
];

const productsData = [
  // Men
  { name: 'Men T-Shirt', description: 'Comfortable cotton t-shirt', price: 19.99, category: 'Men', image: 'https://images-magento.shoppersstop.com/pub/media/catalog/product/S20CSHNYSPRRBLI/S20CSHNYSPRRBLI_BLUE/S20CSHNYSPRRBLI_BLUE.jpg_2000Wx3000H', countInStock: 100 },
  { name: 'Men Jeans', description: 'Stylish blue jeans', price: 39.99, category: 'Men', image: 'https://images-magento.shoppersstop.com/pub/media/catalog/product/CCS24MD1680NV/CCS24MD1680NV_NAVY/CCS24MD1680NV_NAVY.jpg_2000Wx3000H', countInStock: 100 },
  
// Men
  { name: 'Men T-Shirt', description: 'Comfortable cotton t-shirt', price: 19.99, category: 'Men', image: 'https://images-magento.shoppersstop.com/pub/media/catalog/product/S25327120YBIBEI/S25327120YBIBEI_BEIGE/S25327120YBIBEI_BEIGE.jpg_2000Wx3000H', countInStock: 100 },
  { name: 'Men Jeans', description: 'Stylish blue jeans', price: 39.99, category: 'Men', image: 'https://images-magento.shoppersstop.com/pub/media/catalog/product/CCS24MD1680NV/CCS24MD1680NV_NAVY/CCS24MD1680NV_NAVY.jpg_2000Wx3000H', countInStock: 100 },
  // Women
  { name: 'Women Dress', description: 'Elegant summer dress', price: 49.99, category: 'Women', image: 'https://images-magento.shoppersstop.com/pub/media/catalog/product/AW24KSKU49F/AW24KSKU49F_BLACK/AW24KSKU49F_BLACK.jpg_2000Wx3000H', countInStock: 100 },
  { name: 'Women Handbag', description: 'Trendy handbag', price: 59.99, category: 'Women', image: 'https://images-magento.shoppersstop.com/pub/media/catalog/product/S25RGJ2333206M2/S25RGJ2333206M2_MINT/S25RGJ2333206M2_MINT.jpg_2000Wx3000H', countInStock: 100 },
  // Women
  { name: 'Women Dress', description: 'Elegant summer dress', price: 49.99, category: 'Women', image: 'https://images-magento.shoppersstop.com/pub/media/catalog/product/AW24KSSE94F/AW24KSSE94F_RED/AW24KSSE94F_RED.jpg_2000Wx3000H', countInStock: 100 },
  { name: 'Women Handbag', description: 'Trendy handbag', price: 59.99, category: 'Women', image: 'https://images-magento.shoppersstop.com/pub/media/catalog/product/S25RGJ2333206M2/S25RGJ2333206M2_MINT/S25RGJ2333206M2_MINT.jpg_2000Wx3000H', countInStock: 100 },
  // Kids
  { name: 'Kids dress', description: 'Stylish kids dress', price: 14.99, category: 'Kids', image: 'https://images-magento.shoppersstop.com/pub/media/catalog/product/S24700BTEE517/S24700BTEE517_LIME_GREEN/S24700BTEE517_LIME_GREEN.jpg_2000Wx3000H', countInStock: 100 },
  { name: 'Kids Shoes', description: 'Comfortable shoes for kids', price: 24.99, category: 'Kids', image: 'https://images-magento.shoppersstop.com/pub/media/catalog/product/S24FKSK303503L/S24FKSK303503L_BLACK/S24FKSK303503L_BLACK.jpg_2000Wx3000H', countInStock: 100 },
  // Beauty
  { name: 'Lipstick', description: 'Long-lasting lipstick', price: 9.99, category: 'Beauty', image: 'https://images-magento.shoppersstop.com/pub/media/catalog/product/MAC-STXK90_base/MAC-STXK90_NoColour/MAC-STXK90_NoColour.jpg_2000Wx3000H', countInStock: 100 },
  { name: 'Perfume', description: 'Fresh fragrance', price: 29.99, category: 'Beauty', image: 'https://images-magento.shoppersstop.com/pub/media/catalog/product/SS22TMC023043_base/SS22TMC023043_NoColour/SS22TMC023043_NoColour.jpg_2000Wx3000H', countInStock: 100 },
  // Watches
  { name: 'Men Watch', description: 'Classic analog watch', price: 89.99, category: 'Watches', image: 'https://images-magento.shoppersstop.com/pub/media/catalog/product/WCAA832_base/WCAA832_NoColour/WCAA832_NoColour.jpg_2000Wx3000H', countInStock: 100 },
  { name: 'Women Watch', description: 'Elegant ladies watch', price: 99.99, category: 'Watches', image: 'https://images-magento.shoppersstop.com/pub/media/catalog/product/WFT38149NM01_base/WFT38149NM01_NoColour/WFT38149NM01_NoColour.jpg_2000Wx3000Hcd', countInStock: 100 },
  

];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB');

  await Category.deleteMany({});
  await Product.deleteMany({});
  // Remove all users except the sample user
  await User.deleteMany({});

  // Insert categories
  const categories = await Category.insertMany(categoriesData);
  console.log('Categories seeded');

  // Map category names to IDs
  const categoryMap = {};
  categories.forEach(cat => { categoryMap[cat.name] = cat._id; });

  // Insert products with category IDs
  const productsWithCategoryId = productsData.map(prod => ({
    ...prod,
    category: categoryMap[prod.category]
  }));
  await Product.insertMany(productsWithCategoryId);
  console.log('Products seeded');

  // Insert sample user
  const bcrypt = require('bcryptjs');
  const sampleUser = new User({
    name: 'Sample User',
    email: 'sampleuser@example.com',
    passwordHash: bcrypt.hashSync('samplepass', 10),
    phone: '1234567890',
    isAdmin: false,
    street: '123 Main St',
    apartment: '1A',
    zip: '12345',
    city: 'Sample City',
    country: 'Sample Country'
  });
  await User.deleteOne({ email: 'sampleuser@example.com' }); // Remove any duplicate
  const savedUser = await sampleUser.save();
  console.log('Sample user created:', savedUser);

  // Print all users for verification
  const allUsers = await User.find();
  console.log('All users in database:', allUsers);

  process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
