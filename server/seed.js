require('dotenv').config();
const mongoose = require('mongoose');
const Ticket = require('./src/models/Ticket');

// Sample data pools 
const SUBJECTS = [
  'Payment not reflecting in merchant dashboard',
  'Unable to process refund for transaction #TF-8821',
  'API integration returning 401 Unauthorized',
  'Settlement amount mismatch for batch #4492',
  'Webhook not triggering on successful payment',
  'KYC document upload failing on mobile',
  'Currency conversion rate showing incorrectly',
  'Account temporarily suspended — urgent',
  'Two-factor authentication not working',
  'Duplicate charge on customer order #ORD-2291',
  'Payout delayed beyond expected settlement window',
  'Transaction history CSV export is empty',
  'Payment link expired before customer could pay',
  'Chargeback notification not received via email',
  'Sandbox environment not matching production behavior',
  'Unable to onboard new sub-merchant',
  'Fee deduction incorrect on international transfers',
  'Dashboard showing wrong currency symbol',
  'Bulk payment upload failing at row 47',
  'OAuth token refresh failing intermittently',
];

const MESSAGES = [
  'We processed a payment of $4,200 yesterday but it has not reflected in our dashboard after 24 hours. Our transaction ID is TF-88219. Please investigate urgently as it is affecting our reconciliation.',
  'A customer requested a refund 3 days ago but the refund has not been processed. The original transaction ID is ORD-22918. The customer is escalating and we need this resolved.',
  'Our backend integration is throwing 401 errors since yesterday afternoon. We have not changed our API keys. Please check if there was a change on your end. Attached are the logs.',
  'The settled amount for batch #4492 is $112 less than expected. We have cross-checked our records and the discrepancy is consistent. Please review the settlement calculation.',
  'Our webhook endpoint is correctly configured and was working fine until two days ago. Now payment success events are not being sent. We have verified our endpoint is reachable.',
  'Merchants are unable to upload their KYC documents using the mobile app on iOS 17. The upload progress bar reaches 100% but then shows a generic error. Desktop works fine.',
  'The GBP to USD conversion rate shown in our dashboard appears to be from yesterday. We are quoting customers based on this rate and losing money on every transaction.',
  'Our merchant account was suspended this morning with no prior notice. We have an active subscription and no outstanding disputes. Please restore access immediately.',
  'Several of our team members are unable to receive the 2FA SMS code. This is blocking them from accessing the dashboard entirely. We have confirmed the phone numbers are correct.',
  'A customer was charged twice for the same order. The duplicate charge shows up in our transaction history. We need to process a refund for one of them immediately.',
  'Our weekly payout that was scheduled for Monday has still not arrived in our bank account. It is now Wednesday. This is causing cash flow issues for our operations.',
  'When we try to export the last 90 days of transactions to CSV, the downloaded file is completely empty. The dashboard shows 1,240 transactions but nothing exports.',
  'We shared a payment link with a client but it expired before they could complete checkout. The link was supposed to be valid for 48 hours but expired after 2 hours.',
  'We received a chargeback on order #ORD-5518 but were not notified via email as configured. We only found out when checking the dashboard manually two days later.',
  'Behaviour in the sandbox environment differs from production for 3D Secure flows. This is making it impossible to properly test before deploying to production.',
];

const PRIORITIES = ['Low', 'Medium', 'High'];
const STATUSES = ['NEW', 'INVESTIGATING', 'RESOLVED'];

// Helpers 
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const randomDate = (daysBack) => {
  const d = new Date();
  d.setDate(d.getDate() - Math.floor(Math.random() * daysBack));
  d.setHours(Math.floor(Math.random() * 24));
  d.setMinutes(Math.floor(Math.random() * 60));
  return d;
};

//Build tickets 
const generateTickets = (count = 20) =>
  Array.from({ length: count }, (_, i) => ({
    subject: SUBJECTS[i % SUBJECTS.length],
    message: MESSAGES[i % MESSAGES.length],
    priority: pick(PRIORITIES),
    status: pick(STATUSES),
    createdAt: randomDate(30),
    updatedAt: randomDate(10),
  }));

// Run 
const seed = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      console.error('❌  MONGODB_URI not set in .env');
      process.exit(1);
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅  Connected to MongoDB');

    await Ticket.deleteMany({});
    console.log('🗑   Cleared existing tickets');

    const tickets = generateTickets(20);
    await Ticket.insertMany(tickets);
    console.log(`🌱  Seeded ${tickets.length} tickets successfully`);

    // Summary
    const byStatus = await Ticket.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);
    console.log('\n📊  Breakdown:');
    byStatus.forEach(({ _id, count }) => console.log(`    ${_id}: ${count}`));

    process.exit(0);
  } catch (err) {
    console.error('❌  Seed failed:', err.message);
    process.exit(1);
  }
};

seed();
