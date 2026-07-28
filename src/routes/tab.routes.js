const express = require('express');
const router = express.Router();
const tabController = require('../controllers/tab.controller');
const { protect } = require('../middlewares/auth.middleware');

router.use(protect);

router.get('/my-menu', tabController.getMyMenu);

router.post('/', tabController.createTab);
router.get('/', tabController.getTabs);
router.put('/:id', tabController.updateTab);
router.delete('/:id', tabController.deleteTab);

module.exports = router;
