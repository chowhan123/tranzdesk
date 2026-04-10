# TranzDesk — Merchant Support Portal

A full-stack support ticket management system built for TransFi merchants.

---

## Tech Stack

| Layer     | Technology                      |
|-----------|---------------------------------|
| Backend   | Node.js, Express                |
| Database  | MongoDB, Mongoose ODM           |
| Frontend  | React 18, Vite, Tailwind CSS v3 |
| HTTP      | Axios (client) · CORS (server)  |

---

## Quick Start

### Step 1 — Install MongoDB locally (one time only)

**Windows:**
1. Download from https://www.mongodb.com/try/download/community
2. Run the installer (choose "Complete")
3. Open a new terminal and run:
```bash
mongod
```
Leave that terminal open — MongoDB is now running.

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

---

### Step 2 — Setup backend

```bash
cd server
npm install
cp .env.example .env
```

`.env` is already configured for local MongoDB — no changes needed:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/tranzdesk
```

Then start the server:
```bash
npm run dev
```

You should see:
```
✅  MongoDB connected → localhost
🚀  Server running → http://localhost:5000
```

---

### Step 3 — Setup frontend

Open a new terminal:
```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173

---

### Optional — Seed demo data

```bash
cd server
npm run seed
```

Inserts 20 realistic support tickets instantly.

---

## API Reference

| Method | Endpoint           | Body                             | Description      |
|--------|--------------------|----------------------------------|------------------|
| GET    | /api/tickets       | —                                | List all tickets |
| POST   | /api/tickets       | { subject, message, priority }   | Create a ticket  |
| PATCH  | /api/tickets/:id   | { status }                       | Update status    |
| GET    | /health            | —                                | Health check     |

**Priority:** Low · Medium · High
**Status:** NEW · INVESTIGATING · RESOLVED

---

## Project Structure

```
tranzdesk/
├── server/
│   ├── index.js
│   ├── seed.js
│   ├── .env.example
│   └── src/
│       ├── config/
│       │   ├── constants.js
│       │   └── db.js
│       ├── models/Ticket.js
│       ├── controllers/ticketController.js
│       ├── middleware/
│       │   ├── validateTicket.js
│       │   └── errorHandler.js
│       └── routes/ticketRoutes.js
│
└── client/
    └── src/
        ├── api/tickets.js
        ├── hooks/
        │   ├── useTickets.js
        │   └── useToast.js
        ├── components/
        │   ├── layout/Header.jsx
        │   ├── tickets/
        │   │   ├── TicketForm.jsx
        │   │   ├── TicketTable.jsx
        │   │   └── StatusUpdateModal.jsx
        │   └── ui/
        │       ├── Modal.jsx
        │       ├── StatusBadge.jsx
        │       ├── PriorityBadge.jsx
        │       ├── Toast.jsx
        │       └── Spinner.jsx
        └── pages/Dashboard.jsx
```

---

## Architectural Choices

- **MVC pattern** — routes, controllers, middleware and models are fully separated
- **Two-layer validation** — middleware catches bad requests before DB, Mongoose schema enforces data integrity
- **React Portal modal** — renders outside component tree so position fixed always works correctly
- **Pagination** — 10 tickets per page with page number buttons
- **Custom hooks** — useTickets and useToast keep all side effects out of UI components
- **Vite proxy** — /api/* proxied to :5000 so no CORS config needed in development
