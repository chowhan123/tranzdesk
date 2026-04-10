const express = require('express');
const router = express.Router();
const { getAllTickets, createTicket, updateTicketStatus} = require('../controllers/ticketController');
const { validateCreateTicket, validateUpdateStatus } = require('../middleware/validateTicket');

router.get('/', getAllTickets);
router.post('/', validateCreateTicket, createTicket);
router.patch('/:id', validateUpdateStatus, updateTicketStatus);

module.exports = router;
