const express = require('express');
const router = express.Router();
const designationController = require('../controllers/designation.controller');
const { protect } = require('../middlewares/auth.middleware');

router.use(protect);

/**
 * @swagger
 * tags:
 *   name: Designations
 *   description: Designation Master APIs
 */

/**
 * @swagger
 * /api/v1/designations:
 *   get:
 *     summary: Get all designations
 *     tags: [Designations]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of designations
 *   post:
 *     summary: Create a new designation
 *     tags: [Designations]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - type
 *               - level
 *               - roleId
 *             properties:
 *               name:
 *                 type: string
 *                 example: President
 *               type:
 *                 type: string
 *                 example: Executive Committee
 *               level:
 *                 type: string
 *                 example: L1
 *               roleId:
 *                 type: integer
 *                 example: 2
 *               status:
 *                 type: string
 *                 enum: [Active, Inactive]
 *                 default: Active
 *     responses:
 *       201:
 *         description: Designation created successfully
 */
router.route('/')
  .get(designationController.getDesignations)
  .post(designationController.createDesignation);

/**
 * @swagger
 * /api/v1/designations/{id}:
 *   get:
 *     summary: Get designation details by ID
 *     tags: [Designations]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Designation details
 *   put:
 *     summary: Update designation
 *     tags: [Designations]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               type:
 *                 type: string
 *               level:
 *                 type: string
 *               roleId:
 *                 type: integer
 *               status:
 *                 type: string
 *                 enum: [Active, Inactive]
 *     responses:
 *       200:
 *         description: Designation updated successfully
 *   delete:
 *     summary: Delete designation
 *     tags: [Designations]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Designation deleted successfully
 */
router.route('/:id')
  .get(designationController.getDesignationById)
  .put(designationController.updateDesignation)
  .delete(designationController.deleteDesignation);

module.exports = router;
