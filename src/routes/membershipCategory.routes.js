const express = require('express');
const router = express.Router();
const membershipCategoryController = require('../controllers/membershipCategory.controller');
const { protect } = require('../middlewares/auth.middleware');

// Apply auth middleware to all routes
router.use(protect);

router.post('/', membershipCategoryController.createCategory);
router.get('/', membershipCategoryController.getCategories);
router.get('/:id', membershipCategoryController.getCategoryById);
router.put('/:id', membershipCategoryController.updateCategory);
router.delete('/:id', membershipCategoryController.deleteCategory);

module.exports = router;
