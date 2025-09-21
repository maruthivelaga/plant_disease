import api from './api';

export const chatService = {
  // Send message to chatbot
  async sendMessage(message, sessionId = 'default') {
    try {
      const response = await api.post('/chat/message', {
        message,
        sessionId
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get chat history
  async getChatHistory(sessionId = 'default', page = 1, limit = 50) {
    try {
      const response = await api.get('/chat/history', {
        params: {
          sessionId,
          page,
          limit
        }
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Clear chat history
  async clearChatHistory(sessionId = 'default') {
    try {
      const response = await api.delete('/chat/clear', {
        data: { sessionId }
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};

// Export individual functions
export const { sendMessage, getChatHistory, clearChatHistory } = chatService;
