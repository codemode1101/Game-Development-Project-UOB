# Automated Test Evidence & Verification Report

**Project:** Fish Hunter (CIS045-3 Distributed Service Architectures)  
**Test Framework:** Jest 29 + Supertest 7  
**Database Test Mode:** In-Memory MongoDB (`mongodb-memory-server`)  
**Status:** ✅ **100% PASSING (15 of 15 Tests)**  

---

## 1. Test Execution Summary

```text
Test Suites: 4 passed, 4 total
Tests:       15 passed, 15 total
Snapshots:   0 total
Ran all test suites in band.
```

---

## 2. Test Suite Breakdown

### 2.1 External Fish Game API Adapter (`tests/fish.service.test.js`)
* **Objective:** Verify interoperability with Dr. Marc Conrad's Fish Game API (`https://marcconrad.com/uob/fish/api.php?out=json`), validate data contract, and test error-recovery fallback mechanism.
* **Test Cases:**
  1. `should fetch a valid puzzle with image URL and integer solution between 0 and 9`:
     * **Input:** `GET https://marcconrad.com/uob/fish/api.php?out=json`
     * **Expected:** Response contains valid URL in `imageUrl`, an integer `solution` (`fish`) between 0 and 9, and `chest` metadata.
     * **Result:** **PASSED** (live Fish Game API verified).
  2. `should gracefully handle network failure and engage the fallback cache`:
     * **Input:** Initialized adapter with unreachable domain `https://invalid-fish-server-404.com/api.php`.
     * **Expected:** Retries 2 times with backoff, intercepts connection failure, logs warning, and smoothly serves a verified cached puzzle without throwing unhandled exceptions.
     * **Result:** **PASSED** (fallback engaged seamlessly).

---

### 2.2 Virtual Identity & Authentication (`tests/auth.test.js`)
* **Objective:** Verify registration, bcrypt password hashing, `httpOnly` cookie generation, session verification, guest accounts, and route protection.
* **Test Cases:**
  1. `POST /api/auth/register should create a new user and set httpOnly cookie`:
     * **Expected:** HTTP 201 Created, user object returned (excluding password hash), `Set-Cookie` header present with `token` cookie.
     * **Result:** **PASSED**.
  2. `POST /api/auth/login should authenticate user with correct credentials`:
     * **Expected:** HTTP 200 OK, valid JWT issued in `Set-Cookie`.
     * **Result:** **PASSED**.
  3. `POST /api/auth/login should reject invalid password`:
     * **Expected:** HTTP 401 Unauthorized (`Invalid credentials`), cookie cleared.
     * **Result:** **PASSED**.
  4. `POST /api/auth/guest should generate a guest identity and cookie`:
     * **Expected:** HTTP 201 Created, auto-generated username `Guest_XXXX`, `isGuest: true`, valid JWT cookie.
     * **Result:** **PASSED**.
  5. `GET /api/auth/me should return current user when session cookie is provided`:
     * **Expected:** HTTP 200 OK with authenticated user profile.
     * **Result:** **PASSED**.
  6. `GET /api/auth/me should deny access when cookie is absent`:
     * **Expected:** HTTP 401 Unauthorized (`Access denied: No authentication token provided`).
     * **Result:** **PASSED**.

---

### 2.3 Core Game Logic & Anti-Cheat Protection (`tests/game.test.js`)
* **Objective:** Ensure server creates games, conceals the solution from the client, validates answers server-side, manages lives and score, and calculates streak multipliers.
* **Test Cases:**
  1. `POST /api/game/start should create a new game session with hidden solution`:
     * **Critical Security Verification:** Asserts `res.body.game.currentRound.solution === undefined`. The client never receives the puzzle answer during an active round.
     * **Result:** **PASSED**.
  2. `GET /api/game/round should return current round with solution concealed`:
     * **Expected:** HTTP 200 OK with sanitized round state.
     * **Result:** **PASSED**.
  3. `POST /api/game/answer should validate answer, update lives or score, and reveal solution`:
     * **Expected:** HTTP 200 OK. Solution is revealed only after submission for feedback; lives and score update.
     * **Result:** **PASSED**.
  4. `POST /api/game/answer should reject invalid non-digit values`:
     * **Expected:** HTTP 400 Bad Request when digit is out of range (e.g. 99).
     * **Result:** **PASSED**.
  5. `POST /api/game/answer should intercept client solution tampering with 403 Forbidden`:
     * **Expected:** Anti-cheat middleware intercepts and rejects attempts by clients to submit a claimed solution directly.
     * **Result:** **PASSED**.

---

### 2.4 Leaderboard & User History (`tests/leaderboard.test.js`)
* **Objective:** Ensure scores are persisted, aggregated by player personal best, ranked descending, and accessible via personal history endpoints.
* **Test Cases:**
  1. `GET /api/leaderboard should return ranked leaderboard entries`:
     * **Expected:** HTTP 200 OK. Results sorted descending by `points`. Rank numbers 1..N assigned properly.
     * **Result:** **PASSED**.
  2. `GET /api/users/me/history should return personal match history for authenticated user`:
     * **Expected:** HTTP 200 OK. Returns historical runs for the active user session.
     * **Result:** **PASSED**.

---

## 3. Frontend Production Build Verification
* **Tool:** Vite 6.4.6 + PostCSS + Tailwind CSS
* **Modules Transformed:** 1,704 modules
* **Output:**
  * `dist/index.html`: 1.01 kB
  * `dist/assets/index.css`: 33.72 kB (gzipped: 6.46 kB)
  * `dist/assets/index.js`: 342.62 kB (gzipped: 109.01 kB)
* **Build Time:** 14.59s
* **Status:** ✅ **Zero Errors, Zero Type Warnings**
