const { PRIORITY, STATUS } = require('../config/constants');

const validateCreateTicket = (req, res, next) => {
  const { subject, message, priority } = req.body;
  const errors = [];

  if (!subject || typeof subject !== 'string' || !subject.trim()) {
    errors.push('subject is required');
  } else if (subject.trim().length > 200) {
    errors.push('subject must be 200 characters or fewer');
  }

  if (!message || typeof message !== 'string' || !message.trim()) {
    errors.push('message is required');
  } else if (message.trim().length > 2000) {
    errors.push('message must be 2000 characters or fewer');
  }

  if (!priority) {
    errors.push('priority is required');
  } else if (!Object.values(PRIORITY).includes(priority)) {
    errors.push(`priority must be one of: ${Object.values(PRIORITY).join(', ')}`);
  }

  if (errors.length) {
    return res.status(400).json({ success: false, errors });
  }
  next();
};

const validateUpdateStatus = (req, res, next) => {
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ success: false, errors: ['status is required'] });
  }

  if (!Object.values(STATUS).includes(status)) {
    return res.status(400).json({
      success: false,
      errors: [`status must be one of: ${Object.values(STATUS).join(', ')}`],
    });
  }
  next();
};

module.exports = { validateCreateTicket, validateUpdateStatus };
