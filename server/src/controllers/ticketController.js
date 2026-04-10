const Ticket = require('../models/Ticket');

const getAllTickets = async (req, res, next) => {
  try {
    const tickets = await Ticket.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: tickets.length, data: tickets });
  } catch (err) {
    next(err);
  }
};

const createTicket = async (req, res, next) => {
  try {
    const { subject, message, priority } = req.body;
    const ticket = await Ticket.create({ subject, message, priority });
    res.status(201).json({ success: true, data: ticket });
  } catch (err) {
    next(err);
  }
};

const updateTicketStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const ticket = await Ticket.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!ticket) {
      return res.status(404).json({ success: false, message: `Ticket ${id} not found` });
    }

    res.status(200).json({ success: true, data: ticket });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid ticket ID format' });
    }
    next(err);
  }
};

module.exports = { getAllTickets, createTicket, updateTicketStatus };
