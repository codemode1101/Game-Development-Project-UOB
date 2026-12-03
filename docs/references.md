# Academic Declaration & External References Log

**Student Name:** T.Venujan  
**Unit Title & Code:** CIS045-3 Distributed Service Architectures  
**Assignment Title:** Coursework: Video Presentation & Software Artefact (Fish Game API)  
**Institution:** University of Bedfordshire (UOB)  
**Academic Year:** 2025/2026 (Semester 1)  

---

## 1. Academic Integrity Declaration
I confirm that the software artefact and documentation submitted in this repository represent my own work, developed in accordance with the assessment brief and marking rubric for unit CIS045-3. External libraries, tools, and referenced APIs have been acknowledged and referenced below in compliance with University academic standards.

---

## 2. External APIs & Third-Party Services

### 2.1 The Fish Game API
* **Author / Provider:** Dr. Marc Conrad (University of Bedfordshire)
* **Base Endpoint:** `https://marcconrad.com/uob/fish/api.php`
* **Documentation:** `https://marcconrad.com/uob/fish/doc.php`
* **Output Formats:** JSON (`out=json`), CSV (`out=csv`)
* **Role in Project:** Serves dynamic fish equation matrix puzzle images (`question`) and single-digit solutions (`fish`).
* **Implementation Details:**
  * Called **strictly server-side** by `server/src/services/fish.service.js` using Axios.
  * The solution is concealed from the client browser during active rounds to eliminate client-side cheating (Network DevTools inspection).
  * Wrapped with 6-second timeouts, two-stage exponential backoff retry, and an interoperability fallback cache to ensure uninterrupted gameplay even during external API downtime.

---

## 3. Reference to Coursework Materials & Sample Code

* **University Sample Code:** `FishGame26.zip` (comprising `Game.java`, `GameEngine.java`, `GameServer.java`, `GameGUI.java`, `LoginData.java`, `LoginGUI.java` by Dr. Marc Conrad).
* **Evolution of Artefact:** 
  * The original Java Swing desktop client and basic console server demonstrate fundamental coupling, file reading, and simple GUI event loops.
  * This submission re-architects the concept into a modern, distributed full-stack MERN (MongoDB, Express, React, Node.js) web application.
  * The desktop GUI was transitioned to a responsive React SPA with Tailwind CSS.
  * The synchronous Java URL stream was replaced with an asynchronous, fault-tolerant Node.js HTTP adapter service with Socket.io real-time WebSocket event broadcasts.

---

## 4. Core Libraries & Frameworks

| Library / Tool | Version | Purpose in Fish Hunter | Reference / License |
| :--- | :--- | :--- | :--- |
| **Node.js** | 22.x | Server runtime environment | OpenJS Foundation (MIT) |
| **Express.js** | 4.21.x | RESTful API server routing & middleware | OpenJS Foundation (MIT) |
| **React** | 18.3.x | Declarative user interface SPA layer | Meta Open Source (MIT) |
| **Vite** | 6.x | Frontend build tool and development server | Evan You & Vite Contributors (MIT) |
| **Mongoose / MongoDB** | 8.9.x | Object Data Modeling (ODM) for database entities | MongoDB Inc. (Apache 2.0) |
| **Socket.io** | 4.8.x | Real-time WebSocket bidirectional event streaming | Damien Arrachegues & Socket.io (MIT) |
| **bcryptjs** | 2.4.x | Cryptographic password hashing (salt rounds: 10) | Daniel Schwarz (MIT) |
| **jsonwebtoken** | 9.0.x | Stateless Virtual Identity authentication tokens | Auth0 / Okta (MIT) |
| **cookie-parser** | 1.4.x | HTTP cookie parsing for `httpOnly` JWT cookies | Express.js (MIT) |
| **Helmet** | 8.0.x | HTTP security headers protection | Helmetjs (MIT) |
| **express-rate-limit** | 7.5.x | Brute-force and DoS protection for endpoints | Nathan Friedly (MIT) |
| **Axios** | 1.7.x | HTTP client for external Fish API communication | Matt Zabriskie (MIT) |
| **Tailwind CSS** | 3.4.x | Utility-first CSS styling framework | Tailwind Labs (MIT) |
| **Lucide React** | 0.475.x | Accessible vector iconography | Lucide Contributors (ISC) |
| **Jest & Supertest** | 29.x / 7.x | Automated unit, service, and integration testing | Meta / TJ Holowaychuk (MIT) |

---

## 5. Artificial Intelligence & Scaffolding Assistance Log
* **Assistance Used:** Antigravity AI Agent (Google DeepMind)
* **Scope of Assistance:**
  1. Scaffolding directory structure and MERN boilerplate according to best practices.
  2. Construction of automated Jest test suites for integration tests.
  3. Guidance on video presentation script timings and rubric adherence.
* **Verification & Customization:**
  * All business rules (3 lives, 10 rounds, level difficulty scaling, base 100 + time bonus + streak multiplier, hint power-up deduction) were designed, tested, and validated against the live Fish Game API.
