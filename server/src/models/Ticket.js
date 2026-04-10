const mongoose = require('mongoose');
const { PRIORITY, STATUS } = require('../config/constants');

const ticketSchema = new mongoose.Schema(
  {
    subject: {
      type: String,
      required: [true, 'Subject is required'],
      trim: true,
      maxlength: [200, 'Subject must be 200 characters or fewer'],
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
      maxlength: [2000, 'Message must be 2000 characters or fewer'],
    },
    priority: {
      type: String,
      enum: {
        values: Object.values(PRIORITY),
        message: `Priority must be one of: ${Object.values(PRIORITY).join(', ')}`,
      },
      required: [true, 'Priority is required'],
    },
    status: {
      type: String,
      enum: {
        values: Object.values(STATUS),
        message: `Status must be one of: ${Object.values(STATUS).join(', ')}`,
      },
      default: STATUS.NEW,
    },
  },
  {
    timestamps: true,       // adds createdAt + updatedAt automatically
    versionKey: false,      
  }
);

ticketSchema.index({ status: 1, createdAt: -1 });
ticketSchema.index({ priority: 1 });

const Ticket = mongoose.model('Ticket', ticketSchema);

module.exports = Ticket;
