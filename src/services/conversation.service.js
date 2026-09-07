const { Conversation, User, ConversationMember, Message } = require('../models');

// Start or fetch a 1:1 conversation between two users
const getOrCreateOneToOne = async (userId, otherUserId) => {
  // Find conversations where both users are members and isGroup = false
  const existing = await Conversation.findOne({
    where: { isGroup: false },
    include: [
      {
        model: User,
        where: { id: [userId, otherUserId] },
      },
    ],
  });

  if (existing) {
    const memberCount = await ConversationMember.count({
      where: { conversationId: existing.id },
    });
    if (memberCount === 2) return existing;
  }

  const conversation = await Conversation.create({ isGroup: false });
  await ConversationMember.bulkCreate([
    { conversationId: conversation.id, userId },
    { conversationId: conversation.id, userId: otherUserId },
  ]);

  return conversation;
};

const createGroup = async (name, memberIds) => {
  const conversation = await Conversation.create({ name, isGroup: true });
  await ConversationMember.bulkCreate(
    memberIds.map((userId) => ({ conversationId: conversation.id, userId }))
  );
  return conversation;
};

const getUserConversations = async (userId) => {
  const user = await User.findByPk(userId, {
    include: [{ model: Conversation }],
  });
  return user ? user.Conversations : [];
};

const getMessages = async (conversationId, limit = 50, offset = 0) => {
  return Message.findAll({
    where: { conversationId },
    include: [{ model: User, as: 'sender', attributes: ['id', 'username'] }],
    order: [['createdAt', 'DESC']],
    limit,
    offset,
  });
};

module.exports = { getOrCreateOneToOne, createGroup, getUserConversations, getMessages };