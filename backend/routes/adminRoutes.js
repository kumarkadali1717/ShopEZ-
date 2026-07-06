const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { admin } = require('../middleware/admin');
const { getDashboardStats } = require('../controllers/adminController');

router.get('/stats', protect, admin, getDashboardStats);

module.exports = router;
