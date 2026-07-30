const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./config/swagger');
const authRoutes = require('./routes/auth.routes');

const app = express();
const path = require('path');

app.use(cors());
app.use(express.json());

// Serve static uploads folder
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// Swagger Documentation Route
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

// Routes will be registered here
const fieldRoutes = require('./routes/field.routes');
const projectSettingRoutes = require('./routes/projectSetting.routes');
const memberRoutes = require('./routes/member.routes');
const utilsRoutes = require('./routes/utils.routes');
const businessRoutes = require('./routes/business.routes');
const uploadRoutes = require('./routes/upload.routes');
const membershipCategoryRoutes = require('./routes/membershipCategory.routes');
const memberTypeRoutes = require('./routes/memberType.routes');
const roleRoutes = require('./routes/role.routes');
const tabRoutes = require('./routes/tab.routes');
const chatbotRoutes = require('./routes/chatbot.routes');
const memberStatusApprovalRoutes = require('./routes/memberStatusApproval.routes');
const blogRoutes = require('./routes/blog.routes');
const userRoutes = require('./routes/user.routes');
const designationRoutes = require('./routes/designation.routes');
const besanuTemplateRoutes = require('./routes/besanuTemplate.routes');
const bookRoutes = require('./routes/book.routes');


app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/fields', fieldRoutes);
app.use('/api/v1/project-settings', projectSettingRoutes);
app.use('/api/v1/members', memberRoutes);
app.use('/api/v1/business', businessRoutes);
app.use('/api/v1/utils', utilsRoutes);
app.use('/api/v1/upload', uploadRoutes);
app.use('/api/v1/membership-categories', membershipCategoryRoutes);
app.use('/api/v1/member-types', memberTypeRoutes);
app.use('/api/v1/roles', roleRoutes);
app.use('/api/v1/tabs', tabRoutes);
app.use('/api/v1/chatbot', chatbotRoutes);
app.use('/api/v1/member-status-approvals', memberStatusApprovalRoutes);
app.use('/api/v1/blogs', blogRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/designations', designationRoutes);
app.use('/api/v1/besanu-templates', besanuTemplateRoutes);
app.use('/api/v1/books', bookRoutes);


module.exports = app;
