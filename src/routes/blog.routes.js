const express = require('express');
const router = express.Router();
const blogController = require('../controllers/blog.controller');

/**
 * @swagger
 * tags:
 *   name: Blogs
 *   description: Blog Master APIs
 */

/**
 * @swagger
 * /api/v1/blogs:
 *   get:
 *     summary: Get all blogs
 *     tags: [Blogs]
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
 *         description: List of blogs
 *   post:
 *     summary: Create a new blog
 *     tags: [Blogs]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - shortDescription
 *             properties:
 *               title:
 *                 type: string
 *                 example: Real-Time Support & Faster Communication
 *               description:
 *                 type: string
 *                 example: <p>Detailed blog content goes here...</p>
 *               shortDescription:
 *                 type: string
 *                 example: Brief summary of the blog post.
 *               bannerImage:
 *                 type: string
 *                 example: /uploads/blogs/banner.png
 *               slug:
 *                 type: string
 *                 example: real-time-support-faster-communication
 *               isActive:
 *                 type: boolean
 *                 default: true
 *     responses:
 *       201:
 *         description: Blog created successfully
 */
router.route('/')
  .get(blogController.getBlogs)
  .post(blogController.createBlog);

/**
 * @swagger
 * /api/v1/blogs/{id}:
 *   get:
 *     summary: Get blog details by ID
 *     tags: [Blogs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Blog details
 *   put:
 *     summary: Update blog
 *     tags: [Blogs]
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
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               shortDescription:
 *                 type: string
 *               bannerImage:
 *                 type: string
 *               slug:
 *                 type: string
 *               isActive:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Blog updated successfully
 *   delete:
 *     summary: Delete blog
 *     tags: [Blogs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Blog deleted successfully
 */
router.route('/:id')
  .get(blogController.getBlogById)
  .put(blogController.updateBlog)
  .delete(blogController.deleteBlog);

module.exports = router;
