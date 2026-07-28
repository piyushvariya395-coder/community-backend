const express = require('express');
const router = express.Router();
const projectSettingController = require('../controllers/projectSetting.controller');

/**
 * @swagger
 * tags:
 *   name: ProjectSettings
 *   description: Project Settings APIs
 */

/**
 * @swagger
 * /api/v1/project-settings:
 *   get:
 *     summary: Get all project settings
 *     tags: [ProjectSettings]
 *     responses:
 *       200:
 *         description: List of project settings
 *   post:
 *     summary: Create a new project setting
 *     tags: [ProjectSettings]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fieldId:
 *                 type: string
 *               isCompulsory:
 *                 type: boolean
 *               isEditable:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Created
 */
router.route('/')
  .get(projectSettingController.getSettings)
  .post(projectSettingController.createSetting);

/**
 * @swagger
 * /api/v1/project-settings/{id}:
 *   put:
 *     summary: Update project setting
 *     tags: [ProjectSettings]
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
 *               isCompulsory:
 *                 type: boolean
 *               isEditable:
 *                 type: boolean
 *   delete:
 *     summary: Delete project setting
 *     tags: [ProjectSettings]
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
  .put(projectSettingController.updateSetting)
  .delete(projectSettingController.deleteSetting);

module.exports = router;
