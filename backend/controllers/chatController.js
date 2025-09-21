const Chat = require('../models/Chat');

// Mock AI responses for farming questions
const generateBotResponse = async (message) => {
  const responses = {
    'tomato': 'Tomatoes need full sun (6-8 hours daily), well-draining soil with pH 6.0-6.8, and consistent watering. Plant after the last frost date.',
    'disease': 'Common signs of plant diseases include wilting, discolored leaves, spots, and stunted growth. Early detection and proper treatment are key.',
    'fertilizer': 'Use balanced NPK fertilizer (10-10-10) for general crops. Organic options include compost, manure, and bone meal.',
    'watering': 'Water deeply but less frequently. Most plants need 1-2 inches per week. Water early morning to reduce evaporation and disease.',
    'pest': 'Integrated Pest Management (IPM) combines biological, cultural, and chemical controls. Monitor regularly and use least toxic options first.',
    'soil': 'Good soil should be well-draining, rich in organic matter, and have proper pH. Test soil annually and add compost regularly.',
    'harvest': 'Harvest timing depends on the crop. Look for size, color, and firmness indicators. Morning harvests often have better quality.',
    'organic': 'Organic farming uses natural methods: compost, crop rotation, beneficial insects, and organic approved inputs. Avoid synthetic chemicals.',
    'weather': 'Weather affects plant growth significantly. Protect from extreme temperatures, provide adequate water during dry spells.',
    'prevention': 'Prevent diseases with proper spacing, crop rotation, resistant varieties, and good sanitation practices.'
  };

  const lowerMessage = message.toLowerCase();

  for (const [keyword, response] of Object.entries(responses)) {
    if (lowerMessage.includes(keyword)) {
      return response;
    }
  }

  return "I'm here to help with farming questions! Ask me about plant diseases, fertilizers, watering, pests, soil management, or specific crops like tomatoes.";
};

// @desc    Send chat message
// @route   POST /api/chat/message
// @access  Private
const sendMessage = async (req, res) => {
  try {
    const { message, sessionId } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: 'Message is required'
      });
    }

    // Generate bot response
    const botResponse = await generateBotResponse(message);

    // Find or create chat session
    let chat = await Chat.findOne({ 
      user: req.user._id, 
      sessionId: sessionId || 'default'
    });

    if (!chat) {
      chat = new Chat({
        user: req.user._id,
        sessionId: sessionId || 'default',
        messages: []
      });
    }

    // Add user message and bot response
    chat.messages.push({
      type: 'user',
      content: message,
      timestamp: new Date()
    });

    chat.messages.push({
      type: 'bot',
      content: botResponse,
      timestamp: new Date()
    });

    await chat.save();

    res.json({
      success: true,
      data: {
        userMessage: message,
        botResponse: botResponse,
        sessionId: chat.sessionId
      }
    });

  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get chat history
// @route   GET /api/chat/history
// @access  Private
const getChatHistory = async (req, res) => {
  try {
    const { sessionId, page = 1, limit = 50 } = req.query;

    const chat = await Chat.findOne({
      user: req.user._id,
      sessionId: sessionId || 'default'
    });

    if (!chat) {
      return res.json({
        success: true,
        data: {
          messages: [],
          sessionId: sessionId || 'default'
        }
      });
    }

    // Get recent messages
    const startIndex = Math.max(0, chat.messages.length - (page * limit));
    const messages = chat.messages.slice(startIndex);

    res.json({
      success: true,
      data: {
        messages: messages,
        sessionId: chat.sessionId,
        totalMessages: chat.messages.length
      }
    });

  } catch (error) {
    console.error('Get chat history error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

module.exports = {
  sendMessage,
  getChatHistory
};
