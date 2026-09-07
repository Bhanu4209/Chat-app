const Joi = require('joi');

const oneToOne = Joi.object({
  otherUserId: Joi.number().integer().required(),
});

const group = Joi.object({
  name: Joi.string().min(1).max(100).required(),
  memberIds: Joi.array().items(Joi.number().integer()).min(1).required(),
});

module.exports = { oneToOne, group };