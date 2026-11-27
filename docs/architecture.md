# Fish Hunter — System Architecture & Design Themes

This document details the architectural blueprint of **Fish Hunter**, a real-time full-stack MERN game built for **CIS045-3 Distributed Service Architectures** at the University of Bedfordshire. It provides the technical justification and design decisions for each of the four core evaluation themes required for First Class (70%+) achievement.

---

## 1. System Topology

```text
 React 18 + Vite (Client)          Node.js + Express (Server)           External Service
┌─────────────────────────┐  REST   ┌─────────────────────────┐  HTTP    ┌────────────────────┐
│ Pages & UI Components   │────────>│ Routes                  │─────────>│ Dr. Marc Conrad's  │
│ Custom Hooks (useGame)  │  JWT    │ Controllers (Waiters)   │  JSON    │ Fish Game API      │
│ HTTP Client (Axios)     │<────────│ Services (Chefs)        │<─────────│ (PHP Web Service)  │
│ Socket.io Client        │         │ Models (Pantry)         │          └────────────────────┘
└───────────┬─────────────┘         └────────────┬────────────┘
            │                                    │
            │          WebSockets                │           Database
            └════════ (ws://:5000) ══════════════╡        ┌────────────────────┐
               Live Leaderboard & Feeds          └───────>│ MongoDB Atlas /    │
                                                          │ In-Memory Fallback │
                                                          └────────────────────┘
```

---

## 2. Theme 1: Software Design Principles (Low Coupling & High Cohesion)

### The Restaurant Analogy
To visualize separation of concerns, our server mirrors a well-run restaurant:
* **React UI (The Dining Room):** The customer interacts with visual representations (puzzle images, keypad, timers). It never touches raw ingredients or communicates with food suppliers.
* **Controllers (The Waiters):** `auth.ctrl.js`, `game.ctrl.js`, `leaderboard.ctrl.js`. Waiters take orders from the customer (HTTP request), perform input sanitization, hand tickets to the kitchen, and return the prepared dish (HTTP JSON response). The waiter never cooks!
* **Services (The Chefs):** `fish.service.js`, `game.service.js`, `score.service.js`. Chefs encapsulate pure domain logic, mathematical scoring formulas, streak state transitions, and external supplier integration. The chef never speaks directly to the dining room customer!
* **Models (The Pantry):** `User.js`, `Game.js`, `Score.js`. The structured database schemas and persistence stores where data is safely stored and retrieved.

### Cohesion in the Adapter Pattern (`fish.service.js`)
* The Fish Game API is an external dependency. By encapsulating all network requests, schema validation (`question`, `fish`, `chest`), timeout safeguards, and fallback caching inside `fish.service.js`, any change in Dr. Conrad's API contract requires changing **only this single file**. The controllers and game engine remain entirely untouched.

### Architectural Alternative & Trade-Off: Monolith vs. Microservices
* **Alternative Considered:** Splitting the system into an Auth Microservice, Game Microservice, and Leaderboard Microservice using Docker containers and gRPC.
* **Justification for Chosen Design:** A modular monolith with clean internal layering was selected. For this application's scale, a microservices split introduces substantial network latency, distributed transaction complexity (two-phase commits across MongoDB instances), and operational overhead, without offering measurable throughput benefits. Modular layering gives us the clean boundaries of microservices with the zero-latency in-memory method invocation of a monolith.

---

## 3. Theme 2: Event-Driven Programming

The application implements a dual-tier event-driven hierarchy:

```text
┌─────────────────┐       emit('answer:checked')       ┌────────────────────────┐
│  Game Service   │ ─────────────────────────────────> │ Internal EventEmitter  │
└─────────────────┘                                    │        (Bus)           │
                                                       └───────────┬────────────┘
                                                                   │
                                            ┌──────────────────────┴──────────────────────┐
                                            ▼                                             ▼
                               ┌────────────────────────┐                    ┌────────────────────────┐
                               │ Score Recording Worker │                    │   Socket.io Gateway    │
                               │ (Persists to MongoDB)  │                    │ (Pushes to Browsers)   │
                               └────────────────────────┘                    └────────────────────────┘
```

### Event Layers:
1. **User Interface Events:** Button clicks, keypad selections, timer tick intervals (`useTimer.js`).
2. **Internal Process Events (Node.js `EventEmitter`):**
   * `round:started`: Triggered when a new puzzle is prepared.
   * `answer:checked`: Emitted when an answer is evaluated, carrying score, lives, and streak payloads.
   * `game:completed`: Emitted upon game over or round 10 completion.
3. **Network Broadcast Events (Socket.io):**
   * `leaderboard:update`: Broadcasts top 10 rankings to all active browser windows the moment any game completes.
   * `activity:feed`: Real-time notifications of player streak achievements (e.g., "Player achieved a 3x Answer Streak!").

### Architectural Alternative & Trade-Off: Polling vs. WebSockets
* **Alternative Considered:** Client-side HTTP polling (fetching `GET /api/leaderboard` every 2 seconds via `setInterval`).
* **Justification for Chosen Design:** HTTP polling produces heavy server CPU load, redundant HTTP header overhead, and stale data between intervals. Socket.io full-duplex WebSockets establish a single persistent TCP connection, broadcasting updates only when state changes actually occur (Zero idle network traffic).

---

## 4. Theme 3: Interoperability

Interoperability represents the ability of diverse software components to exchange and interpret data seamlessly across programming languages and network boundaries.

### 1. Node.js Express ↔ External PHP Fish Game API
* **Protocol & Format:** HTTP/1.1 REST over TLS, exchanging standardized JSON payloads (`out=json`).
* **Cross-Language Resilience:** The game server (Node.js/V8) consumes data produced by Dr. Marc Conrad’s PHP application.
* **Resilience Strategy:**
  * Strict request timeouts (6,000 ms) preventing hanging worker threads.
  * 2-stage exponential backoff retry.
  * Interoperability Fallback: If Dr. Conrad's server is down, an internal verified cache provides valid fish puzzles, ensuring zero downtime for players.

### 2. React SPA ↔ Node.js Express API
* **Data Transport:** JSON over RESTful endpoints.
* **Cross-Origin Resource Sharing (CORS):** Strict CORS policies configured with origin validation and `credentials: true` for cookie transport.

### Architectural Alternative & Trade-Off: GraphQL vs. REST
* **Alternative Considered:** Implementing a GraphQL schema for client-server communication.
* **Justification for Chosen Design:** REST with JSON was chosen because game requests are deterministic (e.g. submit digit, start game) without deeply nested relationship queries. REST provides native HTTP caching semantics, lower payload parsing overhead, and predictable endpoint isolation.

---

## 5. Theme 4: Virtual Identity & Security

### 1. Password Protection & Cryptographic Hashing
* User passwords are never stored in plain text. They are hashed using **bcrypt** with a work factor of 10 (`bcrypt.genSalt(10)`).
* Bcrypt incorporates a unique cryptographic salt per user, preventing rainbow table attacks and protecting against credential stuffing.

### 2. Stateless JWT in `httpOnly` Cookies
* Authentication tokens are signed using JSON Web Tokens (HMAC-SHA256) with a secret key.
* The JWT is delivered to the browser inside an **`httpOnly` cookie**:
  * **`httpOnly: true`**: Inaccessible to JavaScript `document.cookie`, completely eliminating token theft via Cross-Site Scripting (XSS).
  * **`sameSite: 'lax'` / `'none'`**: Mitigates Cross-Site Request Forgery (CSRF).
  * **`secure: true`** in production: Enforces HTTPS transmission.

### 3. Dual Identity Modes (Registered vs. Guest)
* Players can register for permanent lifetime stats and profile tracking.
* Casual visitors can trigger "Quick Play as Guest", which instantly creates an ephemeral virtual identity (`Guest_XXXX`), allowing immediate gameplay without barriers.

### Architectural Alternative & Trade-Off: Server Sessions vs. Stateless JWT
* **Alternative Considered:** Stateful server sessions stored in Redis or MongoDB session stores.
* **Justification for Chosen Design:** Stateless JWT tokens allow horizontal server scaling without requiring centralized session replication across nodes. The token itself carries the claims (`id`, `username`, `isGuest`), validated cryptographically in $O(1)$ time by any server instance.
