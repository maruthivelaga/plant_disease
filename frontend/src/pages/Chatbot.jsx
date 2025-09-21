import React, { useState, useEffect, useRef } from 'react';
import { sendMessage, getChatHistory } from '../services/chat';
import { formatDate } from '../utils/helpers';
import { LoadingSpinner } from '../components/common/Loading';
import TreeBackground from '../components/animations/TreeBackground';

const Chatbot = ({ user }) => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    loadChatHistory();
    // Focus on input
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadChatHistory = async () => {
    try {
      const response = await getChatHistory();
      if (response.messages && response.messages.length > 0) {
        setMessages(response.messages);
      } else {
        // Welcome message if no history
        setMessages([{
          type: 'bot',
          content: "🌱 Hello! I'm your AI farming assistant. I can help you with plant diseases, crop care, fertilizers, watering tips, and much more. What would you like to know?",
          timestamp: new Date()
        }]);
      }
    } catch (error) {
      console.error('Error loading chat history:', error);
      // Fallback welcome message
      setMessages([{
        type: 'bot',
        content: "🌱 Hello! I'm your AI farming assistant. How can I help you today?",
        timestamp: new Date()
      }]);
    } finally {
      setIsLoadingHistory(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = inputMessage.trim();
    setInputMessage('');
    setIsLoading(true);

    // Add user message to chat
    const newUserMessage = {
      type: 'user',
      content: userMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newUserMessage]);

    try {
      const response = await sendMessage(userMessage);

      // Add bot response to chat
      const botMessage = {
        type: 'bot',
        content: response.botResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);

      // Add error message
      const errorMessage = {
        type: 'bot',
        content: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment. In the meantime, remember to check your plants regularly and water them appropriately! 🌱",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickQuestion = (question) => {
    setInputMessage(question);
    inputRef.current?.focus();
  };

  const quickQuestions = [
    "How to identify plant diseases?",
    "Best time to water plants?",
    "What fertilizer should I use?",
    "How to prevent pest problems?",
    "Signs of nutrient deficiency?",
    "Organic farming tips?"
  ];

  if (isLoadingHistory) {
    return (
      <div className="page-container flex items-center justify-center">
        <LoadingSpinner size="large" text="Loading chat..." />
      </div>
    );
  }

  return (
    <div className="page-container relative">
      <TreeBackground />

      <div className="content-container relative z-10">
        <div className="text-center mb-8 animate-slideInDown">
          <h1 className="section-title">
            🤖 AI Farm Assistant
          </h1>
          <p className="text-lg text-emerald-700 max-w-2xl mx-auto">
            Get instant expert advice on crop care, disease prevention, and farming best practices.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Chat Container */}
          <div className="card h-[600px] flex flex-col animate-slideInUp">
            {/* Chat Header */}
            <div className="flex items-center space-x-3 p-4 border-b border-gray-200">
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                <span className="text-xl">🤖</span>
              </div>
              <div>
                <h3 className="font-semibold text-emerald-700">Farm Assistant</h3>
                <p className="text-sm text-emerald-600">Always here to help • Online</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                    <div
                      className={`rounded-2xl px-4 py-3 ${
                        message.type === 'user'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{message.content}</p>
                    </div>
                    <div className={`text-xs text-gray-500 mt-1 ${message.type === 'user' ? 'text-right' : 'text-left'}`}>
                      {formatDate(message.timestamp)}
                    </div>
                  </div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.type === 'user' ? 'bg-emerald-600 text-white ml-3 order-1' : 'bg-emerald-100 text-emerald-600 mr-3 order-2'
                  }`}>
                    {message.type === 'user' ? '👤' : '🤖'}
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                      🤖
                    </div>
                    <div className="bg-gray-100 rounded-2xl px-4 py-3">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <div className="border-t border-gray-200 p-4">
              <form onSubmit={handleSendMessage} className="flex space-x-3">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask me about farming, plant diseases, or crop care..."
                  className="flex-1 px-4 py-3 border border-emerald-300 rounded-full bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!inputMessage.trim() || isLoading}
                  className="btn-primary px-6 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <LoadingSpinner size="small" className="text-white" />
                  ) : (
                    <>
                      <span className="mr-1">📤</span>
                      Send
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Quick Questions */}
          <div className="mt-8 card animate-fadeIn">
            <h3 className="text-lg font-semibold text-emerald-600 mb-4 text-center">
              💡 Quick Questions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickQuestion(question)}
                  className="text-left p-3 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors text-sm text-emerald-700 hover:text-emerald-800"
                >
                  <span className="mr-2">❓</span>
                  {question}
                </button>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fadeIn">
            <div className="text-center p-4 bg-gradient-to-br from-emerald-50 to-lime-50 rounded-xl border border-emerald-200">
              <div className="text-3xl mb-2">🌱</div>
              <h4 className="font-semibold text-emerald-700 mb-2">Plant Care</h4>
              <p className="text-xs text-emerald-600">Get advice on watering, fertilizing, and general plant care</p>
            </div>

            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-emerald-50 rounded-xl border border-blue-200">
              <div className="text-3xl mb-2">🔍</div>
              <h4 className="font-semibold text-blue-700 mb-2">Disease ID</h4>
              <p className="text-xs text-blue-600">Learn to identify and treat plant diseases effectively</p>
            </div>

            <div className="text-center p-4 bg-gradient-to-br from-amber-50 to-emerald-50 rounded-xl border border-amber-200">
              <div className="text-3xl mb-2">🐛</div>
              <h4 className="font-semibold text-amber-700 mb-2">Pest Control</h4>
              <p className="text-xs text-amber-600">Natural and effective pest management strategies</p>
            </div>

            <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-emerald-50 rounded-xl border border-purple-200">
              <div className="text-3xl mb-2">🌾</div>
              <h4 className="font-semibold text-purple-700 mb-2">Crop Tips</h4>
              <p className="text-xs text-purple-600">Seasonal advice and best practices for different crops</p>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-8 text-center text-xs text-gray-500 opacity-75">
            💡 This AI assistant provides general farming advice. For serious plant diseases or complex issues, 
            please consult with local agricultural experts or extension services.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
