const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const tc = require('../controllers/transactionController');

router.use(protect);
router.post('/', tc.createTransaction);
router.get('/', tc.listTransactions);
router.get('/summary', tc.summary);
router.put('/:id', tc.updateTransaction);
router.delete('/:id', tc.deleteTransaction);

module.exports = router;
