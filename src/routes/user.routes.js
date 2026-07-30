const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { protect } = require('../middlewares/auth.middleware');

router.use(protect);

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User Master APIs
 */

/**
 * @swagger
 * /api/v1/users:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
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
 *         description: List of users
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userName
 *               - address
 *               - password
 *               - mobile
 *               - email
 *               - roleId
 *             properties:
 *               userName:
 *                 type: string
 *                 example: Riya Patel
 *               address:
 *                 type: string
 *                 example: Surat
 *               password:
 *                 type: string
 *                 example: Riya@123#
 *               mobile:
 *                 type: string
 *                 example: "9033800178"
 *               alternativeMobile:
 *                 type: string
 *                 example: "9925406474"
 *               email:
 *                 type: string
 *                 example: riya.kcipl@gmail.com
 *               roleId:
 *                 type: integer
 *                 example: 2
 *               image:
 *                 type: string
 *                 example: /uploads/users/photo.png
 *               status:
 *                 type: string
 *                 enum: [Active, Inactive]
 *                 default: Active
 *     responses:
 *       201:
 *         description: User created successfully
 */
router.route('/')
  .get(userController.getUsers)
  .post(userController.createUser);

/**
 * @swagger
 * /api/v1/users/{id}:
 *   get:
 *     summary: Get user details by ID
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User details
 *   put:
 *     summary: Update user
 *     tags: [Users]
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
 *               userName:
 *                 type: string
 *               address:
 *                 type: string
 *               password:
 *                 type: string
 *               mobile:
 *                 type: string
 *               alternativeMobile:
 *                 type: string
 *               email:
 *                 type: string
 *               roleId:
 *                 type: integer
 *               image:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [Active, Inactive]
 *     responses:
 *       200:
 *         description: User updated successfully
 *   delete:
 *     summary: Delete user
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User deleted successfully
 */
router.route('/:id')
  .get(userController.getUserById)
  .put(userController.updateUser)
  .delete(userController.deleteUser);

module.exports = router;
