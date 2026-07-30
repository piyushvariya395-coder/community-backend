const express = require('express');
const router = express.Router();
const besanuTemplateController = require('../controllers/besanuTemplate.controller');
const { protect } = require('../middlewares/auth.middleware');

/**
 * @swagger
 * tags:
 *   name: BesanuTemplates
 *   description: Besanu Template Master APIs
 */

router.use(protect);

/**
 * @swagger
 * /api/v1/besanu-templates:
 *   get:
 *     summary: Get all besanu templates
 *     tags: [BesanuTemplates]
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
 *         description: List of besanu templates
 *   post:
 *     summary: Create a new template
 *     tags: [BesanuTemplates]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - templateName
 *             properties:
 *               templateName:
 *                 type: string
 *                 example: Simple Background
 *               backgroundImage:
 *                 type: string
 *                 example: /uploads/besanu/template1.png
 *               status:
 *                 type: string
 *                 enum: [Active, Inactive]
 *                 default: Active
 *     responses:
 *       201:
 *         description: Template created successfully
 */
router.route('/')
  .get(besanuTemplateController.getTemplates)
  .post(besanuTemplateController.createTemplate);

/**
 * @swagger
 * /api/v1/besanu-templates/{id}:
 *   get:
 *     summary: Get template by ID
 *     tags: [BesanuTemplates]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Template details
 *   put:
 *     summary: Update template
 *     tags: [BesanuTemplates]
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
 *               templateName:
 *                 type: string
 *               backgroundImage:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [Active, Inactive]
 *     responses:
 *       200:
 *         description: Template updated successfully
 *   delete:
 *     summary: Delete template
 *     tags: [BesanuTemplates]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Template deleted successfully
 */
router.route('/:id')
  .get(besanuTemplateController.getTemplateById)
  .put(besanuTemplateController.updateTemplate)
  .delete(besanuTemplateController.deleteTemplate);

module.exports = router;
