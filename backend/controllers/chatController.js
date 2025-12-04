const { generateRecommendation } = require('../services/openaiService');

// In-memory storage for conversation sessions (MVP only)
const sessions = new Map();

const handleChatMessage = async (req, res) => {
  try {
    const { message, sessionId } = req.body;
    const products = req.app.locals.products;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Get or create session
    let conversationHistory = sessions.get(sessionId) || [];

    // Generate AI response
    const aiResponse = await generateRecommendation(
      message,
      products,
      conversationHistory
    );

    // Update conversation history (keep last 5 exchanges)
    conversationHistory.push(
      { role: 'user', content: message },
      { role: 'assistant', content: aiResponse }
    );
    
    if (conversationHistory.length > 10) {
      conversationHistory = conversationHistory.slice(-10);
    }
    
    sessions.set(sessionId, conversationHistory);

    res.json({
      message: aiResponse,
      sessionId: sessionId
    });

  } catch (error) {
    console.error('Chat Error:', error);
    res.status(500).json({ error: 'Failed to process message' });
  }
};

const clearSession = (req, res) => {
  const { sessionId } = req.params;
  sessions.delete(sessionId);
  res.json({ message: 'Session cleared' });
};

module.exports = { handleChatMessage, clearSession };