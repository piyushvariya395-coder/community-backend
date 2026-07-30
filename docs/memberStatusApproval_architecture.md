# Backend Flow & Database Design Document - Member Status Approval

This document outlines the database schema, data flow architecture, Zod validation specifications, and API payload definitions for the **Member Status Approval** module in `community-backend`.

---

## 1. Database Architecture & Schema

### Table: `MemberStatusApprovals`

Defined using Sequelize ORM in `src/models/memberStatusApproval.model.js`.

| Column Name | Data Type | Nullable | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `UUID` | No | `UUIDV4` | Primary Key |
| `memberId` | `UUID` | Yes | `NULL` | Foreign Key referencing `Members.id` |
| `memberName` | `STRING` | No | - | Name of member requesting status change |
| `requestStatus` | `STRING` | No | `'Alive'` | Requested status (e.g. Decreased, Deceased, Inactive) |
| `requestReason` | `TEXT` | Yes | `NULL` | Reason submitted for request |
| `reason` | `TEXT` | Yes | `NULL` | Synced alias for `requestReason` |
| `requestedBy` | `STRING` | No | `'App Admin'` | Entity or user initiating request |
| `approvalStatus` | `STRING` | No | `'Pending'` | Status of approval (`Pending`, `Approved`, `Rejected`) |
| `approvalReason` | `TEXT` | Yes | `NULL` | Admin reason for approval/rejection decision |
| `createdBy` | `STRING` | Yes | `NULL` | Creator user ID / email |
| `updatedBy` | `STRING` | Yes | `NULL` | Updater user ID / email |
| `createdAt` | `TIMESTAMP`| No | `NOW` | Timestamp of creation |
| `updatedAt` | `TIMESTAMP`| No | `NOW` | Timestamp of last update |

### Relationships

Configured in `src/utils/syncDatabase.js`:

- `Member.hasMany(MemberStatusApproval, { foreignKey: 'memberId', as: 'statusApprovals', onDelete: 'SET NULL' })`
- `MemberStatusApproval.belongsTo(Member, { foreignKey: 'memberId', as: 'member' })`

---

## 2. Backend Clean Architecture Data Flow

```text
Client Request (HTTP)
   │
   ▼
Routes [src/routes/memberStatusApproval.routes.js]
   │
   ▼
Controller [src/controllers/memberStatusApproval.controller.js]
   │
   ▼
Service [src/services/memberStatusApproval.service.js]
   ├── Zod Validator [src/validators/memberStatusApproval.validator.js]
   │      - validateMemberStatusApproval (Create - full schema)
   │      - validateUpdateMemberStatusApproval (Update - partial schema)
   │
   ▼
Repository [src/repositories/memberStatusApproval.repository.js]
   │
   ▼
Database / Sequelize Model [src/models/memberStatusApproval.model.js]
```

---

## 3. Validation Logic (Zod Schemas)

Located in `src/validators/memberStatusApproval.validator.js`.

### Full Creation Schema (`memberStatusApprovalSchema`)
Used for `POST /api/v1/member-status-approvals`:

- `memberId`: `z.string().uuid().optional().nullable()`
- `memberName`: `z.string().min(1, 'Member Name is required')`
- `requestStatus`: `z.string().min(1, 'Request Status is required')`
- `requestReason`: `z.string().optional().nullable()`
- `reason`: `z.string().optional().nullable()`
- `requestedBy`: `z.string().min(1).optional().default('App Admin')`
- `approvalStatus`: `z.string().optional().default('Pending')`
- `approvalReason`: `z.string().optional().nullable()`

### Partial Update Schema (`updateMemberStatusApprovalSchema`)
Used for `PUT /api/v1/member-status-approvals/:id`:

- Extends `memberStatusApprovalSchema.partial()`.
- Allows partial updates (e.g. updating only `approvalStatus` and `approvalReason` during approval workflows without requiring `memberName` or `requestStatus`).

---

## 4. API Endpoints & Payload Specifications

### 1. `POST /api/v1/member-status-approvals`
**Summary**: Create a member status approval record.

**Request Payload Example**:
```json
{
  "memberId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "memberName": "Tisha R Patel",
  "requestStatus": "Decreased",
  "requestReason": "test dec",
  "requestedBy": "App Admin",
  "approvalStatus": "Pending",
  "approvalReason": ""
}
```

---

### 2. `PUT /api/v1/member-status-approvals/:id`
**Summary**: Update an approval record status and approval reason.

**Request Payload Example (Approval Workflow)**:
```json
{
  "approvalStatus": "Approved",
  "approvalReason": "Verified request details and updated member status"
}
```

---

### 3. `GET /api/v1/member-status-approvals`
**Summary**: Retrieve paginated list of approval records with search filtering.

---

### 4. `GET /api/v1/member-status-approvals/:id`
**Summary**: Retrieve a single record by UUID.

---

### 5. `DELETE /api/v1/member-status-approvals/:id`
**Summary**: Delete a record by UUID.

---

## 5. File Inventory

| Layer | File Path |
| :--- | :--- |
| **Model** | `src/models/memberStatusApproval.model.js` |
| **Validator** | `src/validators/memberStatusApproval.validator.js` |
| **Repository** | `src/repositories/memberStatusApproval.repository.js` |
| **Service** | `src/services/memberStatusApproval.service.js` |
| **Controller** | `src/controllers/memberStatusApproval.controller.js` |
| **Routes** | `src/routes/memberStatusApproval.routes.js` |
| **DB Sync** | `src/utils/syncDatabase.js` |
