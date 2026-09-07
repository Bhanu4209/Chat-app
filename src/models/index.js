const sequelize = require('../config/db');
const User = require('./user.model');
const Conversation = require('./conversationMember.model');
const Message = require('./message.model');
const ConversationMember = require('./conversationMember.model');

// User <-> Conversation (many-to-many via ConversationMember)
User.belongsToMany(Conversation, { through: ConversationMember, foreignKey: 'userId' });
Conversation.belongsToMany(User, { through: ConversationMember, foreignKey: 'conversationId' });

// Conversation -> Messages (one-to-many)
Conversation.hasMany(Message, { foreignKey: 'conversationId', onDelete: 'CASCADE' });
Message.belongsTo(Conversation, { foreignKey: 'conversationId' });

// User -> Messages (sender)
User.hasMany(Message, { foreignKey: 'senderId' });
Message.belongsTo(User, { as: 'sender', foreignKey: 'senderId' });

module.exports = { sequelize, User, Conversation, Message, ConversationMember };