const express = require('express');
const router = express.Router();
const memberTypeController = require('../controllers/memberType.controller');
const { protect } = require('../middlewares/auth.middleware');

// Apply auth middleware to all routes
router.use(protect);

router.post('/', memberTypeController.createType);
router.get('/', memberTypeController.getTypes);
router.get('/:id', memberTypeController.getTypeById);
router.put('/:id', memberTypeController.updateType);
router.delete('/:id', memberTypeController.deleteType);

module.exports = router;
