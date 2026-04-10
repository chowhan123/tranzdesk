# TranzDesk — Merchant Support Portal

A full-stack support ticket management system that allows merchants to create, view, and manage support inquiries.

---

## Tech Stack

| Layer     | Technology                      |
|-----------|---------------------------------|
| Backend   | Node.js, Express.js             |
| Database  | MongoDB, Mongoose               |
| Frontend  | React 18, Vite, Tailwind CSS    |
| HTTP      | Axios                           |

---

## Project Structure

```
tranzdesk/
├── server/                         # Backend
│   ├── index.js                    # Entry point
│   ├── seed.js                     # Demo data script
│   ├── nodemon.json                # Nodemon config
│   ├── .env                        # Environment template
│   └── src/
│       ├── config/
│       │   ├── db.js               # MongoDB connection
│       │   └── constants.js        # Enums (PRIORITY, STATUS)
│       ├── models/
│       │   └── Ticket.js           # Mongoose schema
│       ├── controllers/
│       │   └── ticketController.js # Request handlers
│       ├── middleware/
│       │   ├── validateTicket.js   # Input validation
│       │   └── errorHandler.js     # Global error handler
│       └── routes/
│           └── ticketRoutes.js     # API routes
│
└── client/                         # Frontend
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── src/
        ├── api/
        │   └── tickets.js          # HTTP calls
        ├── hooks/
        │   ├── useTickets.js       # Data fetching
        │   └── useToast.js         # Notifications
        ├── components/
        │   ├── layout/
        │   │   └── Header.jsx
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
        └── pages/
            └── Dashboard.jsx
```

---

## Prerequisites

Make sure you have the following installed before running the project:

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/try/download/community) (local) or a [MongoDB Atlas](https://www.mongodb.com/atlas) account

---

## Getting Started

### 1. Clone or Extract the Project

```bash
cd tranzdesk
```

---

### 2. Backend Setup

**Navigate to the server folder:**
```bash
cd server
```

**Install dependencies:**
```bash
npm install
```

**Create the environment file:**
```bash
cp .env
```

**Open `.env` and set your MongoDB connection:**

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/tranzdesk
```

> If using MongoDB Atlas, replace with your Atlas connection string.
> If your password contains special characters, encode them:
> `@` → `%40` | `#` → `%23` | `$` → `%24`

**Start the backend server:**
```bash
npm run dev
```

**Expected output:**
```
✅  MongoDB connected → localhost
🚀  Server running → http://localhost:5000
```

---

### 3. Frontend Setup

Open a **new terminal** and navigate to the client folder:

```bash
cd client
```

**Install dependencies:**
```bash
npm install
```

**Start the frontend:**
```bash
npm run dev
```

**Expected output:**
```
  VITE v5.x.x  ready in 500ms
  ➜  Local:   http://localhost:5173
```

Open your browser at **http://localhost:5173**

---

### 4. Seed Demo Data (Optional)

To populate the database with 20 sample tickets for testing:

```bash
cd server
npm run seed
```

**Expected output:**
```
✅  Connected to MongoDB
🗑   Cleared existing tickets
🌱  Seeded 20 tickets successfully

📊  Breakdown:
    NEW: 7   INVESTIGATING: 6   RESOLVED: 7
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/tickets` | Get all tickets |
| `POST` | `/api/tickets` | Create a ticket |
| `PATCH` | `/api/tickets/:id` | Update ticket status |

**Priority:** `Low` `Medium` `High`  
**Status:** `NEW` `INVESTIGATING` `RESOLVED`

---

## Features

- **Ticket Creation** — Submit inquiries with subject, message and priority
- **Ticket List** — View all tickets with priority and status color indicators
- **Status Management** — Update ticket status from NEW → INVESTIGATING → RESOLVED
- **Live Stats** — Dashboard cards showing Total, New, Investigating, Resolved counts
- **Filter** — Filter tickets by status using quick filter pills
- **Pagination** — 10 tickets per page with page navigation
- **Notifications** — Toast alerts on every create and update action
- **Responsive** — Works on both desktop and mobile

---

## Architectural Decisions

- **MVC pattern** — routes, controllers, middleware and models fully separated
- **Two-layer validation** — middleware catches bad input before hitting the database; Mongoose schema enforces data integrity at model level
- **Custom React hooks** — all async logic in `useTickets` and `useToast`, components stay pure
- **React Portal modal** — renders on `document.body` so positioning works correctly at all scroll positions
