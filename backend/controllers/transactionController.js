const Transaction = require('../models/Transaction');
const mongoose = require('mongoose');
exports.createTransaction = async (req, res, next) => {
  try {
    const { type, amount, date, description, category } = req.body;
    const tx = await Transaction.create({
      user: req.user._id,
      type,
      amount,
      date: date || Date.now(),
      description,
      category: category || null
    });
    res.json(tx);
  } catch (err) {
    console.error('Create transaction error:', err);
    next(err);
  }
};

exports.updateTransaction = async (req, res, next) => {
  try {
    const tx = await Transaction.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true }
    );
    if (!tx) return res.status(404).json({ message: 'Transaction not found' });
    res.json(tx);
  } catch (err) {
    console.error('Update transaction error:', err);
    next(err);
  }
};

exports.deleteTransaction = async (req, res, next) => {
  try {
    const tx = await Transaction.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });
    if (!tx) return res.status(404).json({ message: 'Transaction not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error('Delete transaction error:', err);
    next(err);
  }
};

exports.listTransactions = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, startDate, endDate, category, minAmount, maxAmount, type } = req.query;

    const filter = { user: req.user._id };

    if (type) filter.type = type;
    if (category) filter.category = category;

    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    if (minAmount) filter.amount = { ...(filter.amount || {}), $gte: Number(minAmount) };
    if (maxAmount) filter.amount = { ...(filter.amount || {}), $lte: Number(maxAmount) };

    const total = await Transaction.countDocuments(filter);   
    const skip = (Number(page) - 1) * Number(limit);

    const data = await Transaction.find(filter)
      .sort({ date: -1 })
      .skip(skip)
      .limit(Number(limit))
      .populate("category");

    return res.json({
      total,
      page: Number(page),
      limit: Number(limit),
      data
    });

  } catch (err) {
    console.error("List transactions error:", err);
    next(err);
  }
};


exports.summary = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const totals = await Transaction.aggregate([
      { $match: { user: userId } },
      { $group: { _id: "$type", total: { $sum: "$amount" } } }
    ]);

    const result = { totalIncome: 0, totalExpense: 0 };  

    totals.forEach(t => {
      if (t._id === "income") result.totalIncome = t.total;
      if (t._id === "expense") result.totalExpense = t.total;
    });

    // last 12 months expense
    const lastYear = new Date();
    lastYear.setMonth(lastYear.getMonth() - 11);

    const monthly = await Transaction.aggregate([
      { $match: { user: userId, date: { $gte: new Date(lastYear) }, type: "expense" } },
      {
        $project: {
          amount: 1,
          month: { $dateToString: { format: "%Y-%m", date: "$date" } }
        }
      },
      { $group: { _id: "$month", total: { $sum: "$amount" } } },
      { $sort: { _id: 1 } }
    ]);

    result.monthlyExpenses = monthly;

    return res.json(result);

  } catch (err) {
    console.error("Summary error:", err);
    next(err);
  }
};

