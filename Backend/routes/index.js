const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoute');
const contactRoutes = require('./contactRoute');
const productRoutes = require('./productRoute');
const orderRoutes = require('./orderRoute');


router.use('/auth', authRoutes);
router.use('/contact', contactRoutes);
router.use('/products', productRoutes);
router.use('/orders', orderRoutes);



module.exports = router;
