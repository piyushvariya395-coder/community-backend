const axios = require('axios');
const chatbotDataService = require('./chatbotData.service');

// Define tools (functions) that Grok can call
const tools = [
  {
    type: 'function',
    function: {
      name: 'getAnalytics',
      description: 'Get overall analytics about the community, including total members, businesses, demographics, business categories, and types.',
      parameters: {
        type: 'object',
        properties: {}
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'searchMembers',
      description: 'Search for members based on a query like name, city, or area.',
      parameters: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description: 'The search term to look for in member names, cities, or areas.'
          }
        },
        required: ['query']
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'searchBusinesses',
      description: 'Search for businesses based on a query like name, category, or line of business.',
      parameters: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description: 'The search term to look for in business names or categories.'
          }
        },
        required: ['query']
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'getConnectionSuggestions',
      description: 'Get connection suggestions for networking based on a given criteria (e.g., an industry, a location, or an interest). It searches from all data available (members and businesses).',
      parameters: {
        type: 'object',
        properties: {
          criteria: {
            type: 'string',
            description: 'The criteria to base connection suggestions on, such as an industry or location.'
          }
        },
        required: ['criteria']
      }
    }
  }
];

const SYSTEM_PROMPT = "You are a helpful community assistant. You can answer questions about community members, businesses, and provide connection suggestions. Use the provided tools to query the database when asked about real-time data or specific members/businesses. Format your responses using Markdown for readability.";

class ChatbotService {
  constructor() {
    // Store chat history in memory. In production, use Redis or a DB table.
    this.activeChats = new Map();
  }

  async handleMessage(sessionId, userMessage) {
    if (!process.env.GROQ_API_KEY) {
      return "I'm sorry, my AI capabilities are currently offline. Please configure the GROQ_API_KEY.";
    }

    // Get or initialize chat history for this session
    let messages = this.activeChats.get(sessionId);
    if (!messages) {
      messages = [{ role: 'system', content: SYSTEM_PROMPT }];
    }

    // Append user message
    messages.push({ role: 'user', content: userMessage });

    try {
      const headers = {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      };

      // First API call directly using axios
      let response = await axios.post('https://api.groq.com/openai/v1/chat/completions', {
        model: 'llama-3.1-8b-instant',
        messages: messages,
        tools: tools,
        tool_choice: 'auto'
      }, { headers });

      let responseMessage = response.data.choices[0].message;

      // Handle tool calls if Grok decides to use them
      if (responseMessage.tool_calls) {
        messages.push(responseMessage); // Add the assistant's tool call message to history

        for (const toolCall of responseMessage.tool_calls) {
          const functionName = toolCall.function.name;
          const functionArgs = JSON.parse(toolCall.function.arguments);
          let functionResponse = null;

          switch (functionName) {
            case 'getAnalytics':
              functionResponse = await chatbotDataService.getAnalytics();
              break;
            case 'searchMembers':
              functionResponse = await chatbotDataService.searchMembers(functionArgs.query);
              break;
            case 'searchBusinesses':
              functionResponse = await chatbotDataService.searchBusinesses(functionArgs.query);
              break;
            case 'getConnectionSuggestions':
              functionResponse = await chatbotDataService.getConnectionSuggestions(functionArgs.criteria);
              break;
            default:
              functionResponse = { error: 'Unknown function' };
          }

          // Add the function execution result back to the messages
          messages.push({
            tool_call_id: toolCall.id,
            role: 'tool',
            name: functionName,
            content: JSON.stringify(functionResponse),
          });
        }

        // Second API call to get the final answer based on tool results
        response = await axios.post('https://api.groq.com/openai/v1/chat/completions', {
          model: 'llama-3.1-8b-instant',
          messages: messages,
        }, { headers });
        
        responseMessage = response.data.choices[0].message;
      }

      // Add final assistant response to history
      messages.push(responseMessage);
      
      // Update session storage
      this.activeChats.set(sessionId, messages);

      return responseMessage.content;
    } catch (error) {
      console.error('Error handling chat message with Grok Direct API:', error.response ? error.response.data : error.message);
      return "I encountered an error while processing your request. Please try again later.";
    }
  }
}

module.exports = new ChatbotService();
