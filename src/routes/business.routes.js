const express = require('express');
const router = express.Router();
const businessController = require('../controllers/business.controller');

// Create a new business
router.post('/', businessController.createBusiness);

// Get all businesses (with pagination/filters)
router.get('/all', businessController.getAllBusinesses);

// Get standard field suggestions
router.get('/suggestions/standard/:fieldName', businessController.getStandardFieldSuggestions);

// Get custom field suggestions
router.get('/suggestions/custom/:fieldId', businessController.getFieldSuggestions);

// Get businesses by member ID
router.get('/member/:memberId', businessController.getBusinessesByMember);

// Get business by ID
router.get('/:id', businessController.getBusinessById);

// Update business
router.put('/:id', businessController.updateBusiness);

// Delete business
router.delete('/:id', businessController.deleteBusiness);

module.exports = router;
