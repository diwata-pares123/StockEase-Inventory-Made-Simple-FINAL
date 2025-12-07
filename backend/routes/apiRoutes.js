const express = require('express');
const router = express.Router();

const {
  getCategories,
  getProducts,
  getProductsByCategory, // <--- ADDED TO IMPORTS
  getUsers,
  getProductById,
  registerUser,
  loginUser, 
  createProduct,
 updateProduct,
deleteProduct,
updateProductQuantity,
} = require('../controllers/apiController');

// GET ROUTES (READ)
router.get('/categories', getCategories);
router.get('/products', getProducts);
router.get('/products/:id', getProductById);
router.get('/products/category/:category_id', getProductsByCategory); // <--- NEW ROUTE
router.get('/users', getUsers);

// POST ROUTES (CREATE & AUTH)
router.post('/users/register', registerUser);
router.post('/users/login', loginUser); 
router.post('/products', createProduct);


// PUT/DELETE ROUTES (UPDATE/DELETE)
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);
router.patch('/products/:id/quantity', updateProductQuantity);

module.exports = router;