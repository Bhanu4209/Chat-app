const { Op } = require('sequelize');
const { Message, User, ConversationMember } = require('../models');

const isMember = async (conversationId, userId) => {
  const member = await ConversationMember.findOne({ where: { conversationId, userId } });
  return !!member;
};

const saveMessage = async ({ conversationId, senderId, content, attachmentUrl, attachmentType }) => {
  const message = await Message.create({
    conversationId,
    senderId,
    content: content || null,
    attachmentUrl: attachmentUrl || null,
    attachmentType: attachmentType || null,
  });

  return Message.findByPk(message.id, {
    include: [{ model: User, as: 'sender', attributes: ['id', 'username'] }],
  });
};

const markAsRead = async (conversationId, userId) => {
  await Message.update(
    { isRead: true },
    {
      where: {
        conversationId,
        senderId: { [Op.ne]: userId }, // only mark others' messages as read
        isRead: false,
      },
    }
  );
};

module.exports = { isMember, saveMessage, markAsRead };