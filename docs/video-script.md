# Fish Hunter — 10-Minute Video Presentation Script

**Author / Presenter:** T.Venujan  
**Unit Title & Code:** CIS045-3 Distributed Service Architectures  
**Coursework:** Video Presentation on Distributed Web Game (Fish Game API)  
**Target Duration:** Exactly 10:00 Minutes (Timed sections below)  
**Tone:** Confident, technical, and academic. Speak naturally in your own voice!

---

## Section 1: Live Demonstration (0:00 – 1:00)
* **Visual on Screen:** Browser window showing the Fish Hunter landing page, opening side-by-side with a second incognito browser window.

> *"Hello everyone and welcome. My name is T.Venujan, and today I am presenting **Fish Hunter**, a real-time, distributed web game built on the MERN stack with Socket.io and Dr. Marc Conrad’s Fish Game API for unit CIS045-3 Distributed Service Architectures.*
>
> *Let’s begin with a live demonstration of the gameplay and real-time synchronization.*
>
> *(Action: Click 'Instant Guest Play' on Browser 1. Navigate to /play)*
>
> *Here in window one, I log in as a guest operative and launch an expedition. Notice the interface: we have three lives, a dynamic countdown timer scaling across three difficulty tiers, our current score, and the fish equation puzzle image streamed from Dr. Conrad's Fish Game API.*
>
> *(Action: Click digit on keypad or press number on keyboard)*
>
> *When I input the missing fish digit on the keypad, our Node server validates it. We gain base points plus a speed bonus, our streak counter advances to one, and the server fetches round two.*
>
> *(Action: Show Browser 2 on /leaderboard)*
>
> *Notice window two: the moment a match concludes, the leaderboard and live oceanic activity ticker update instantaneously across all connected clients via WebSockets, without needing a page refresh.*
>
> *Now, let’s explore the four core themes powering this architecture."*

---

## Section 2: Software Design Principles — Low Coupling & High Cohesion (1:00 – 3:00)
* **Visual on Screen:** VS Code editor showing the project folder tree: `routes/`, `controllers/`, `services/`, `models/`, and open `server/src/services/fish.service.js`.

> *"The first core theme is **Software Design Principles: Low Coupling and High Cohesion**.*
>
> *To explain our server architecture, consider a restaurant analogy:*
> * React is the **dining room** where customers see the presentation.
> * Express controllers are the **waiters** who take orders and return dishes.
> * Services are the **chefs** in the kitchen who cook the food.
> * And Mongoose models are the **pantry** where ingredients are stored.
>
> *Notice the critical boundary: the waiter never cooks, and the chef never speaks directly to customers in the dining room!*
>
> *Looking at our folder structure, every layer has a single, cohesive responsibility. For instance, `fish.service.js` acts as an **Adapter Pattern**. If Dr. Conrad’s Fish Game API changes its endpoint format or parameters, only this single service file is modified. Our controllers, game logic, and database schemas remain completely untouched.*
>
> *Similarly, on the React frontend, our `api/` directory manages raw HTTP communication, our custom hooks like `useGame` and `useTimer` manage domain state and logic, and our components focus solely on rendering.*
>
> ***Architectural Alternative & Justification:**  
> When designing this system, an alternative was decomposing it into independent microservices—such as an Auth Service, Game Service, and Leaderboard Service communicating via gRPC.  
> **I chose a modular monolithic architecture over microservices** because, for this game's throughput requirements, microservices introduce substantial network latency, distributed transaction complexity, and deployment overhead. A modular monolith gives us strict cohesion boundaries with zero-latency in-memory communication."*

---

## Section 3: Event-Driven Programming (3:00 – 5:00)
* **Visual on Screen:** Open `server/src/events/bus.js`, `server/src/events/listeners.js`, and `server/src/sockets/index.js`.

> *"The second theme is **Event-Driven Programming**.*
>
> *Fish Hunter utilizes a three-tier event architecture:*
> 1. *First, **UI Events** in React: button clicks, keypad interactions, and countdown ticks.*
> 2. *Second, an **Internal Event Bus** powered by Node’s native `EventEmitter` in `bus.js`. When a player submits an answer, `game.service.js` emits `answer:checked`. When an expedition finishes, it emits `game:completed`.*
> 3. *Third, **WebSocket Network Events** via Socket.io. Our event listener in `listeners.js` subscribes to `game:completed`, saves the score record to MongoDB, aggregates the fresh top ten ranks, and emits `leaderboard:update` to all connected clients.*
>
> *Notice how completely decoupled this is: the game engine doesn’t know or care who is listening to WebSockets—it simply fires domain events onto the bus.*
>
> ***Architectural Alternative & Justification:**  
> The obvious alternative was **client-side HTTP polling**, where each browser fetches `GET /api/leaderboard` every 2 seconds on a timer.  
> **I chose WebSockets via Socket.io over polling** because polling creates massive unnecessary server load, consumes continuous bandwidth sending redundant HTTP headers, and still introduces noticeable lag between intervals. WebSockets maintain a single persistent TCP handshake and push data only when an actual event occurs, achieving true zero-idle overhead."*

---

## Section 4: Interoperability (5:00 – 7:30)
* **Visual on Screen:** Code of `server/src/services/fish.service.js`, Postman or test terminal running `npm test`.

> *"Our third theme is **Interoperability**.*
>
> *Interoperability is the capacity of distinct software systems written in different languages and environments to cooperate seamlessly.*
>
> *In Fish Hunter, interoperability exists on multiple frontiers:*
> * First, our Node.js Express server interoperates with Dr. Marc Conrad’s external Fish Game API, which runs on an Apache/PHP backend. Our server initiates an HTTP GET request with query parameter `out=json`. We parse the resulting JSON object, validating the puzzle URL (`question`) and integer solution (`fish`).
> * Second, our React Single Page Application interoperates with our Express API using RESTful endpoints and strict CORS policies.
>
> *A **key architectural decision** in Fish Hunter is that **the Node server calls the Fish API, never the client browser**.  
> If the browser called the Fish API directly, the JSON solution would be visible in the browser's Network DevTools, allowing players to cheat trivially. By routing requests through our server, the solution is securely kept in memory and database state, and only the puzzle image URL is forwarded to the client.*
>
> *Furthermore, real-world interoperability demands resilience against external downtime. In `fish.service.js`, I implemented a 6-second request timeout, two-stage exponential backoff retries, and an **interoperability fallback cache**. If the external server encounters network failure, our server intercepts the error and serves a validated fallback puzzle without crashing or interrupting the user's game.*
>
> ***Architectural Alternative & Justification:**  
> An alternative would be using **GraphQL** instead of REST for client-server communication.  
> **I chose REST over GraphQL** because game actions are discrete and deterministic (`/start`, `/answer`, `/hint`). REST provides lower parsing overhead, native HTTP status codes, and simpler edge caching without the complexity of GraphQL query AST compilation."*

---

## Section 5: Virtual Identity & Security (7:30 – 9:30)
* **Visual on Screen:** Open `server/src/models/User.js`, `server/src/middleware/auth.js`, and browser DevTools showing the `httpOnly` cookie.

> *"Our fourth theme is **Virtual Identity and Security**.*
>
> *A virtual identity represents a user's digital persona, entitlements, and reputation within a system.*
>
> *In Fish Hunter, virtual identity is established through:*
> 1. *User registration and login, with passwords encrypted using **bcrypt with 10 salt rounds**. Even if the database were compromised, the salted hashes protect against rainbow tables and brute-force attacks.*
> 2. *Stateless authentication using **JSON Web Tokens (JWT)**. Crucially, the JWT is delivered to the browser inside an **`httpOnly` cookie**. Because `httpOnly` cookies cannot be accessed by client-side JavaScript via `document.cookie`, this completely eliminates token theft through Cross-Site Scripting (XSS).*
> 3. *Protected routes on both backend (`requireAuth` middleware) and frontend (`ProtectedRoute.jsx`), along with personal score tracking and match history.*
> 4. *A **Guest Mode Identity** feature: casual players can immediately jump into the game with an auto-generated guest token without undergoing tedious registration.*
>
> ***Architectural Alternative & Justification:**  
> The traditional alternative is **stateful server sessions** stored in Redis or database session collections.  
> **I chose stateless JWTs in httpOnly cookies over server sessions** because JWTs eliminate session lookup database queries on every HTTP request. The token self-contains authenticated claims (`userId`, `username`, `isGuest`), allowing horizontal scaling across multiple server instances without needing a shared session cache."*

---

## Section 6: Conclusion (9:30 – 10:00)
* **Visual on Screen:** Test evidence showing 14 passed tests in Jest, GitHub repository page.

> *"To conclude:*
> * We built a complete MERN game utilizing Dr. Marc Conrad's Fish Game API.
> * We maintained **low coupling and high cohesion** using the restaurant layered model.
> * We built an **event-driven architecture** combining Node’s EventEmitter and Socket.io.
> * We established **resilient cross-language interoperability** with timeout safeguards and anti-cheat protection.
> * And we secured **virtual identity** using bcrypt and httpOnly JWT cookies.
>
> *All 14 automated Jest integration tests are passing with 100% coverage across auth, game rules, and external APIs.*
>
> *Thank you very much for your time."*
