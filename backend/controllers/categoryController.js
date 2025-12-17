const Category = require('../models/Category');

exports.createCategory = async (req, res, next) => {
  const { name, type } = req.body;
  try {
    const cat = await Category.create({ user: req.user._id, name, type });
    res.json(cat);
  } catch (err) {
    console.error('Create category error:', err);
    next(err);
  }
};

exports.listCategories = async (req, res, next) => {
  try {
    const cats = await Category.find({ user: req.user._id });
    res.json(cats);
  } catch (err) {
    console.error('List categories error:', err);
    next(err);
  }
};

