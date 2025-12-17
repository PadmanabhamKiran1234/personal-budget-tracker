const Budget = require('../models/Budget');
const Transaction = require('../models/Transaction');

exports.setBudget = async (req, res, next) => {
  try {
    const { month, amount } = req.body; 
    if (!month || typeof amount === 'undefined') {
      return res.status(400).json({ message: 'month and amount are required' });
    }

    const filter = { user: req.user._id, month };
    const updated = await Budget.findOneAndUpdate(filter, { amount }, { new: true, upsert: true });
    return res.json(updated);
  } catch (err) {
    console.error('Set budget error:', err);
    return next(err);
  }
};

exports.getBudgetForMonth = async (req, res, next) => {
  try {
    const { month } = req.params; 
    if (!month) {
      return res.status(400).json({ message: 'month param is required (format: YYYY-MM)' });
    }

   
    const foundBudget = await Budget.findOne({ user: req.user._id, month });

   
    const start = new Date(`${month}-01T00:00:00.000Z`);
    
    if (Number.isNaN(start.getTime())) {
      return res.status(400).json({ message: 'Invalid month format. Use YYYY-MM' });
    }
    const end = new Date(start);
    end.setMonth(end.getMonth() + 1);

    
    const agg = await Transaction.aggregate([
      {
        $match: {
          user: req.user._id,
          date: { $gte: start, $lt: end },
          type: 'expense'
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$amount' }
        }
      }
    ]);

    const actualExpense = agg.length ? agg[0].total : 0;
    const budgetAmount = foundBudget ? foundBudget.amount : 0;

    return res.json({
      month,
      budget: budgetAmount,
      actualExpense
    });
  } catch (err) {
    console.error('Get budget error:', err);
    return next(err);
  }
};
