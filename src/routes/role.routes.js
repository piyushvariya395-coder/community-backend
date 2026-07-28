const express = require('express');
const router = express.Router();
const roleController = require('../controllers/role.controller');
const { protect } = require('../middlewares/auth.middleware');

router.use(protect);

router.post('/', roleController.createRole);
router.get('/', roleController.getRoles);
router.put('/:id', roleController.updateRole);
router.delete('/:id', roleController.deleteRole);

router.get('/:id/permissions', roleController.getRolePermissions);
router.post('/:id/permissions', roleController.updateRolePermissions);

module.exports = router;
