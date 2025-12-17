const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const { createCategory, listCategories } = require('../controllers/categoryController');

router.use(protect);
router.post('/', createCategory);
router.get('/', listCategories);

module.exports = router;
