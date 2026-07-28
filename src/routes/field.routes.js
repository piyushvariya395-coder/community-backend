const express = require('express');
const router = express.Router();
const fieldController = require('../controllers/field.controller');

/**
 * @swagger
 * tags:
 *   name: Fields
 *   description: Field Master APIs
 */

/**
 * @swagger
 * /api/v1/fields:
 *   get:
 *     summary: Get all fields
 *     tags: [Fields]
 *     responses:
 *       200:
 *         description: List of fields
 *   post:
 *     summary: Create a new field
 *     tags: [Fields]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               label:
 *                 type: string
 *               type:
 *                 type: string
 *                 enum: [dropdown, radio, checkbox, text, textarea, richtext, email, number, mobile, multiselect, tagging]
 *               options:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     label:
 *                       type: string
 *                     value:
 *                       type: string
 *     responses:
 *       201:
 *         description: Field created successfully
 */
router.route('/')
  .get(fieldController.getFields)
  .post(fieldController.createField);

/**
 * @swagger
 * /api/v1/fields/{id}:
 *   put:
 *     summary: Update field
 *     tags: [Fields]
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
 *               label:
 *                 type: string
 *               type:
 *                 type: string
 *               options:
 *                 type: array
 *   delete:
 *     summary: Delete field
 *     tags: [Fields]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Deleted
 */
router.route('/:id')
  .put(fieldController.updateField)
  .delete(fieldController.deleteField);

module.exports = router;
