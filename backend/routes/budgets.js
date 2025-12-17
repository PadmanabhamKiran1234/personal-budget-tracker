const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const bc = require('../controllers/budgetController');

router.use(protect);
router.post('/', bc.setBudget);
router.get('/:month', bc.getBudgetForMonth);

module.exports = router;
