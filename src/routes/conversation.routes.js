const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/auth.middleware');
const conversationController = require('../controllers/conversation.controller');
const validate = require('../middlewares/validate.middleware');
const conversationValidation = require('../validations/conversation.validation');


router.post('/one-to-one', validate(conversationValidation.oneToOne), conversationController.startOneToOne);
router.post('/group', validate(conversationValidation.group), conversationController.createGroup);

router.use(authMiddleware); // protect all routes below

router.post('/one-to-one', conversationController.startOneToOne);
router.post('/group', conversationController.createGroup);
router.get('/', conversationController.listConversations);
router.get('/:conversationId/messages', conversationController.listMessages);

module.exports = router;