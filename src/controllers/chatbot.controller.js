const chatbotService = require('../services/chatbot.service');
const { z } = require('zod');

// Schema for validating chatbot requests
const chatRequestSchema = z.object({
  message: z.string().min(1, "Message cannot be empty"),
  sessionId: z.string().optional() // Optional session ID to maintain chat history
});

class ChatbotController {
  async handleMessage(req, res) {
    try {
      // Validate request body
      const validatedData = chatRequestSchema.parse(req.body);
      
      // Use user's ID as session ID if available, otherwise generate or use provided one
      const sessionId = req.user ? req.user.id : (validatedData.sessionId || 'default-session');

      const response = await chatbotService.handleMessage(sessionId, validatedData.message);

      return res.status(200).json({
        success: true,
        message: 'Chat processed successfully',
        data: {
          response,
          sessionId
        }
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: error.errors
        });
      }
      
      console.error('Chatbot Controller Error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error while processing chat',
        error: error.message
      });
    }
  }
}

module.exports = new ChatbotController();
