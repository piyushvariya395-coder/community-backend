const express = require('express');
const router = express.Router();
const memberStatusApprovalController = require('../controllers/memberStatusApproval.controller');

/**
 * @swagger
 * tags:
 *   name: MemberStatusApproval
 *   description: Member Status Approval Master APIs
 */

/**
 * @swagger
 * /api/v1/member-status-approvals:
 *   get:
 *     summary: Get all member status approval records
 *     tags: [MemberStatusApproval]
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
 *         description: List of member status approval records
 *   post:
 *     summary: Create a new member status approval record
 *     tags: [MemberStatusApproval]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - memberName
 *               - requestStatus
 *             properties:
 *               memberId:
 *                 type: string
 *                 format: uuid
 *                 description: Unique identifier of member (optional)
 *               memberName:
 *                 type: string
 *                 description: Name of the member
 *                 example: Tisha R Patel
 *               requestStatus:
 *                 type: string
 *                 description: Requested status change (e.g., Decreased, Deceased, Inactive)
 *                 example: Decreased
 *               requestReason:
 *                 type: string
 *                 description: Reason for requesting status change
 *                 example: test dec
 *               reason:
 *                 type: string
 *                 description: Alias for requestReason
 *                 example: test dec
 *               requestedBy:
 *                 type: string
 *                 description: User or admin who initiated the request
 *                 example: App Admin
 *               approvalStatus:
 *                 type: string
 *                 description: Status of the approval request (Pending, Approved, Rejected)
 *                 example: Pending
 *               approvalReason:
 *                 type: string
 *                 description: Reason for approval or rejection
 *                 example: Verified member request details
 *     responses:
 *       201:
 *         description: Member status approval record created successfully
 *       400:
 *         description: Validation error
 */
router.route('/')
  .get(memberStatusApprovalController.getStatusApprovals)
  .post(memberStatusApprovalController.createStatusApproval);

/**
 * @swagger
 * /api/v1/member-status-approvals/{id}:
 *   get:
 *     summary: Get member status approval record by ID
 *     tags: [MemberStatusApproval]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Member status approval record details
 *   put:
 *     summary: Update member status approval record
 *     tags: [MemberStatusApproval]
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
 *               memberId:
 *                 type: string
 *                 format: uuid
 *               memberName:
 *                 type: string
 *                 example: Tisha R Patel
 *               requestStatus:
 *                 type: string
 *                 example: Decreased
 *               requestReason:
 *                 type: string
 *                 example: test dec
 *               reason:
 *                 type: string
 *                 example: test dec
 *               requestedBy:
 *                 type: string
 *                 example: App Admin
 *               approvalStatus:
 *                 type: string
 *                 example: Approved
 *               approvalReason:
 *                 type: string
 *                 example: Approved by admin after review
 *     responses:
 *       200:
 *         description: Member status approval record updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Record not found
 *   delete:
 *     summary: Delete member status approval record
 *     tags: [MemberStatusApproval]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Record deleted successfully
 *       404:
 *         description: Record not found
 */
router.route('/:id')
  .get(memberStatusApprovalController.getStatusApprovalById)
  .put(memberStatusApprovalController.updateStatusApproval)
  .delete(memberStatusApprovalController.deleteStatusApproval);

module.exports = router;
