# 🐟 Fish Hunter — Real-Time MERN Aquatic Puzzle Game

> **University of Bedfordshire (UOB) Coursework Project**  
> **Unit:** CIS045-3 Distributed Service Architectures  
> **Student:** T.Venujan  
> **Repository:** [codemode1101/Game-Development-Project-UOB](https://github.com/codemode1101/Game-Development-Project-UOB)  
> **Live Tests Status:** ✅ 15 / 15 Automated Integration Tests Passing  

---

## 🎮 Overview

**Fish Hunter** is a full-stack, real-time multiplayer equation puzzle game built using the **MERN stack** (MongoDB, Express, React, Node.js) and **Socket.io**, created for the University of Bedfordshire unit **CIS045-3 Distributed Service Architectures**. 

Players solve randomized visual fish equation matrices (`https://marcconrad.com/uob/fish/doc.php`) against an accelerating countdown clock, chain combos to trigger streak score multipliers, and compete on a live real-time global oceanic leaderboard.

### Key Architectural Decision: Anti-Cheat & Interoperability
In Fish Hunter, **the Node.js server calls Dr. Marc Conrad’s external Fish Game API, never the client browser**.  
By keeping the solution strictly on the server and forwarding only the puzzle image URL to the client, client-side cheating via browser network inspection is eliminated. This design also provides a foundation for demonstrating software interoperability, error recovery, and resilience.

---

## 🏛️ System Architecture

```text
 React 18 (Vite SPA)           Express 4 + Node.js (Server)           External Service
┌─────────────────────────┐  REST   ┌─────────────────────────┐  HTTP    ┌────────────────────┐
│ • Pages & UI Components │────────>│ • Routes                │─────────>│ Dr. Marc Conrad's  │
│ • Custom Hooks (useGame)│  JWT    │ • Controllers (Waiters) │  JSON    │ Fish Game API      │
│ • Axios API Client      │<────────│ • Services (Chefs)      │<─────────│ (PHP Web Service)  │
│ • Socket.io Client      │         │ • Models (Pantry)       │          └────────────────────┘
└───────────┬─────────────┘         └────────────┬────────────┘
            │                                    │
            │          WebSockets                │           Database
            └════════ (ws://:5000) ══════════════╡        ┌────────────────────┐
               Live Leaderboard & Feeds          └───────>│ MongoDB Atlas /    │
                                                          │ In-Memory Fallback │
                                                          └────────────────────┘
```

### The Restaurant Analogy:
* **React UI (The Dining Room):** Where the player views the game and interacts with controls.
* **Controllers (The Waiters):** `auth.ctrl.js`, `game.ctrl.js`, `leaderboard.ctrl.js` take requests, validate parameters, and return responses. The waiter never cooks!
* **Services (The Chefs):** `fish.service.js`, `game.service.js`, `score.service.js` execute game rules, scoring logic, and external API requests. The chef never speaks directly to customers!
* **Models (The Pantry):** `User.js`, `Game.js`, `Score.js` store and query persistent data.

---

## 🌟 Four Core Architectural Themes (70%+ First Class / A+ Rubric)

| Theme | Implementation in Fish Hunter | Architectural Alternative Considered & Trade-Off |
| :--- | :--- | :--- |
| **1. Software Design Principles** | Strict MVC layer boundaries; `fish.service.js` acts as an **Adapter pattern** isolating external changes. | **Monolith vs. Microservices:** Chose a modular monolith because microservices introduce substantial network latency, distributed transactions, and deployment complexity for this scale. |
| **2. Event-Driven Programming** | Dual-tier event system: Internal Node.js `EventEmitter` bus emits `round:started`, `answer:checked`, `game:completed`, which triggers Socket.io WebSocket broadcasts (`leaderboard:update`, `activity:feed`). | **WebSockets vs. Polling:** Chose WebSockets to eliminate the continuous CPU load and bandwidth overhead of periodic HTTP polling. |
| **3. Interoperability** | Node.js backend communicates with external PHP/JSON Fish Game API with 6s timeouts, exponential backoff, and an offline fallback cache; React communicates with Express via JSON and strict CORS. | **REST vs. GraphQL:** Chose REST with JSON because game actions are discrete and deterministic, offering lower parsing overhead and simpler caching. |
| **4. Virtual Identity** | User registration and authentication using **bcrypt (10 salt rounds)**; stateless authentication using **JWT stored in `httpOnly` cookies** (defeats XSS); protected routes and instant **Guest Mode**. | **Stateless JWT vs. Stateful Sessions:** Chose stateless JWT in httpOnly cookies to allow horizontal scaling without requiring centralized session replication across instances. |

---

## 🎯 Game Rules & Mechanics

* **3 Lives:** Wrong answers or round timer expirations subtract 1 life.
* **10 Rounds:** A complete game run consists of 10 escalating rounds.
* **Difficulty Scaling:**
  * **Level 1 (Rounds 1–3):** 30 seconds per round.
  * **Level 2 (Rounds 4–7):** 20 seconds per round.
  * **Level 3 (Rounds 8–10):** 10 seconds per round.
* **Dynamic Scoring Formula:**
  $$\text{Score} = (\text{Base } 100 + \text{Time Bonus}) \times \text{Streak Multiplier}$$
  * Time Bonus = $\text{Remaining Seconds} \times \text{Level Bonus Multiplier}$
  * Streak Multiplier = **2x** after 3 correct answers in a row; **3x** after 6 in a row.
* **Hint Power-Up:** Eliminates 3 incorrect digits on the keypad for a cost of 50 points.
* **Server-Side Validation:** The server strictly validates round expiry and answer correctness. The client timer is for presentation only.

---

## 📁 Repository Structure

```text
heart-hunter/
├── materials/               # CIS045-3 Assessment brief, FAQ, and original sample zip archive
│   ├── CIS045-3_AY2627_SEM1_Assessment.docx
│   ├── FAQ_AY2627_CIS045-3.docx
│   └── FishGame26.zip
├── server/
│   ├── src/
│   │   ├── config/          # db.js (Mongoose + in-memory fallback), env.js
│   │   ├── models/          # User.js, Game.js (hidden solution), Score.js
│   │   ├── routes/          # auth.routes.js, game.routes.js, leaderboard.routes.js, user.routes.js
│   │   ├── controllers/     # auth.ctrl.js, game.ctrl.js, leaderboard.ctrl.js, user.ctrl.js
│   │   ├── services/        # fish.service.js, game.service.js, score.service.js
│   │   ├── middleware/      # auth.js (JWT httpOnly), errorHandler.js, rateLimit.js
│   │   ├── events/          # bus.js (EventEmitter), listeners.js
│   │   ├── sockets/         # index.js (Socket.io WebSocket server)
│   │   ├── app.js           # Express application configuration
│   │   └── server.js        # Server bootstrap entry point
│   ├── tests/               # Jest & Supertest integration test suites
│   ├── package.json
│   └── .env.example
├── client/
│   ├── src/
│   │   ├── api/             # http.js (Axios), authApi.js, gameApi.js, leaderboardApi.js
│   │   ├── hooks/           # useAuth.js, useGame.js, useTimer.js, useSocket.js
│   │   ├── context/         # AuthContext.jsx
│   │   ├── components/      # PuzzleImage, NumberPad, Timer, ScoreBoard, Navbar, etc.
│   │   ├── pages/           # Home, Login, Register, Play, Leaderboard, Profile
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── .env.example
├── docs/
│   ├── references.md        # AI / external code log & academic integrity statement
│   ├── test-evidence.md     # Automated test results & endpoint verification
│   ├── architecture.md      # Detailed technical architecture document
│   └── video-script.md      # Timed 10-minute presentation video script
├── package.json             # Root concurrency scripts
├── .gitignore
└── README.md
```

---

## 🚀 Quick Start Guide

### Prerequisites
* **Node.js** (v18 or higher recommended, tested on v22)
* **npm** (v9 or higher)

### 1. Installation
Clone the repository and install all dependencies:

```bash
git clone https://github.com/codemode1101/Game-Development-Project-UOB.git
cd Game-Development-Project-UOB
npm run install:all
```

### 2. Environment Configuration
The application is pre-configured to run out of the box with zero external configuration!
* If no external `MONGODB_URI` is provided, the server **automatically starts an in-memory MongoDB instance** (`mongodb-memory-server`) for frictionless evaluation.
* To connect your own MongoDB Atlas cluster, create `server/.env`:
  ```env
  PORT=5000
  NODE_ENV=development
  CLIENT_URL=http://localhost:5173
  MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/fish_hunter
  JWT_SECRET=your_secret_key_here
  FISH_API_URL=https://marcconrad.com/uob/fish/api.php
  ```

### 3. Launch Development Environment
Run both backend and frontend concurrently with a single command:

```bash
npm run dev
```

* **Frontend:** Open [http://localhost:5173](http://localhost:5173) in your browser.
* **Backend API:** Running on [http://localhost:5000](http://localhost:5000).

---

## 🧪 Running Automated Tests

Run the full Jest & Supertest integration suite:

```bash
npm run test:server
```

---

## 📋 Grade Cap Checklist

* [x] **Fish Game API Integration:** The game fully communicates with Dr. Marc Conrad's Fish Game API via server-side adapter (`https://marcconrad.com/uob/fish/doc.php`).
* [x] **Anti-Cheat:** Solution is hidden on the server and never sent to the browser during active rounds.
* [x] **Four Core Themes:** Low coupling / high cohesion, event-driven architecture, interoperability, and virtual identity thoroughly implemented.
* [x] **Alternatives & Trade-offs:** Every architectural theme includes an evaluated alternative with explicit reasons for the chosen design.
* [x] **AI / External Code Log:** Provided in [`docs/references.md`](docs/references.md).
* [x] **Automated Test Evidence:** Provided in [`docs/test-evidence.md`](docs/test-evidence.md).
* [x] **10-Minute Video Script:** Formatted with exact timings in [`docs/video-script.md`](docs/video-script.md).
* [x] **Independent Code Submission:** Repository contains full working codebase ready for tutor review.
