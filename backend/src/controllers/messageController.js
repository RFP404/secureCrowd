const Message = require('../models/Message');
const Alert = require('../models/Alert');

// Simple emergency detection keywords
const emergencyKeywords = [
  'fire', 'emergency', 'help', 'injured', 'missing', 'lost',
  'crush', 'panic', 'danger', 'suspicious', 'threat', 'attack',
  'evacuate', 'medical', 'accident', 'urgent'
];

const detectEmergency = (messageContent) => {
  const lowercaseContent = messageContent.toLowerCase();
  return emergencyKeywords.some(keyword => lowercaseContent.includes(keyword));
};

exports.sendMessage = async (req, res) => {
  try {
    const { content, sectionId } = req.body;

    const isEmergency = detectEmergency(content);

    const message = new Message({
      sender: req.userId,
      sectionId,
      content,
      isEmergency
    });

    await message.save();

    // If emergency detected, create alert
    if (isEmergency) {
      const alert = new Alert({
        reportedBy: req.userId,
        sectionId,
        type: 'suspicious_activity',
        description: `AI-detected emergency from message: ${content}`,
        severity: 'high',
        aiDetected: true,
        originalMessage: message._id
      });

      await alert.save();
    }

    res.status(201).json({
      message: 'Message sent successfully',
      data: {
        id: message._id,
        content: message.content,
        isEmergency: message.isEmergency,
        timestamp: message.timestamp
      }
    });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
};

exports.getMessages = async (req, res) => {
  try {
    const { sectionId, limit = 50, offset = 0 } = req.query;

    const messages = await Message.find({ sectionId })
      .populate('sender', 'firstName lastName')
      .sort({ timestamp: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(offset));

    const total = await Message.countDocuments({ sectionId });

    res.status(200).json({
      messages,
      total,
      limit: parseInt(limit),
      offset: parseInt(offset)
    });
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
};

exports.getSectionMessages = async (req, res) => {
  try {
    const { sectionId } = req.params;

    const messages = await Message.find({ sectionId })
      .populate('sender', 'firstName lastName email')
      .sort({ timestamp: -1 })
      .limit(100);

    res.status(200).json({ messages });
  } catch (error) {
    console.error('Get section messages error:', error);
    res.status(500).json({ error: 'Failed to fetch section messages' });
  }
};
