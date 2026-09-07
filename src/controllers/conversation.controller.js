const catchAsync = require('../utils/catchAsync');
const conversationService = require('../services/conversation.service');

const startOneToOne = catchAsync(async (req, res) => {
  const { otherUserId } = req.body;
  const conversation = await conversationService.getOrCreateOneToOne(req.user.id, otherUserId);
  res.status(200).json({ success: true, data: conversation });
});

const createGroup = catchAsync(async (req, res) => {
  const { name, memberIds } = req.body;
  const allMembers = [...new Set([...memberIds, req.user.id])];
  const conversation = await conversationService.createGroup(name, allMembers);
  res.status(201).json({ success: true, data: conversation });
});

const listConversations = catchAsync(async (req, res) => {
  const conversations = await conversationService.getUserConversations(req.user.id);
  res.status(200).json({ success: true, data: conversations });
});

const listMessages = catchAsync(async (req, res) => {
  const { conversationId } = req.params;
  const { limit, offset } = req.query;
  const messages = await conversationService.getMessages(
    conversationId,
    Number(limit) || 50,
    Number(offset) || 0
  );
  res.status(200).json({ success: true, data: messages });
});

module.exports = { startOneToOne, createGroup, listConversations, listMessages };