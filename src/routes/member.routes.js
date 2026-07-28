const express = require('express');
const router = express.Router();
const memberController = require('../controllers/member.controller');
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() });

/**
 * @swagger
 * tags:
 *   name: Members
 *   description: Member Management APIs
 */

/**
 * @swagger
 * /api/v1/members:
 *   get:
 *     summary: Get all members with filters and pagination
 *     tags: [Members]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search by name, mobile, or ID
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: gender
 *         schema:
 *           type: string
 *       - in: query
 *         name: city
 *         schema:
 *           type: string
 *       - in: query
 *         name: area
 *         schema:
 *           type: string
 *       - in: query
 *         name: age
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of members
 *   post:
 *     summary: Create a new member
 *     tags: [Members]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstName:
 *                 type: string
 *               middleName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               mobile:
 *                 type: string
 *               email:
 *                 type: string
 *               dob:
 *                 type: string
 *                 format: date
 *               address:
 *                 type: string
 *               area:
 *                 type: string
 *               city:
 *                 type: string
 *               gender:
 *                 type: string
 *               customFields:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     fieldId:
 *                       type: string
 *                     value:
 *                       type: string
 *     responses:
 *       201:
 *         description: Member created successfully
 */
router.route('/')
  .get(memberController.getMembers)
  .post(memberController.createMember);

/**
 * @swagger
 * /api/v1/members/suggestions/{fieldId}:
 *   get:
 *     summary: Get field suggestions for auto-complete
 *     tags: [Members]
 *     parameters:
 *       - in: path
 *         name: fieldId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of suggestions
 */
router.route('/suggestions/:fieldId')
  .get(memberController.getFieldSuggestions);

/**
 * @swagger
 * /api/v1/members/standard-suggestions/{fieldName}:
 *   get:
 *     summary: Get field suggestions for standard fields
 *     tags: [Members]
 *     parameters:
 *       - in: path
 *         name: fieldName
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of suggestions
 */
router.route('/standard-suggestions/:fieldName')
  .get(memberController.getStandardFieldSuggestions);

/**
 * @swagger
 * /api/v1/members/import/template:
 *   get:
 *     summary: Download member import Excel template
 *     tags: [Members]
 *     responses:
 *       200:
 *         description: Excel file
 */
router.route('/import/template')
  .get(memberController.generateImportTemplate);

/**
 * @swagger
 * /api/v1/members/import:
 *   post:
 *     summary: Import members from Excel
 *     tags: [Members]
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Excel report of import
 */
router.route('/import')
  .post(upload.single('file'), memberController.importMembers);


/**
 * @swagger
 * /api/v1/members/{id}:
 *   get:
 *     summary: Get member by ID
 *     tags: [Members]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Member details
 *   put:
 *     summary: Update member details
 *     tags: [Members]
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
 *               firstName:
 *                 type: string
 *               middleName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               mobile:
 *                 type: string
 *               email:
 *                 type: string
 *               dob:
 *                 type: string
 *                 format: date
 *               address:
 *                 type: string
 *               area:
 *                 type: string
 *               city:
 *                 type: string
 *               gender:
 *                 type: string
 *               customFields:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     fieldId:
 *                       type: string
 *                     value:
 *                       type: string
 *     responses:
 *       200:
 *         description: Member updated successfully
 *   delete:
 *     summary: Delete a member
 *     tags: [Members]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Member deleted
 */
router.route('/:id')
  .get(memberController.getMemberById)
  .put(memberController.updateMember)
  .delete(memberController.deleteMember);

router.route('/:id/family')
  .get(memberController.getFamilyMembers);

module.exports = router;
