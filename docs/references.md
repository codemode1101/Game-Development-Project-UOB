# Academic Declaration & External References Log

**Student Name:** Bijon  
**Coursework:** Game Development Project (Heart Hunter)  
**Institution:** University of Bedfordshire (UOB)  
**Academic Year:** 2025/2026  
**Module:** Game Development & Distributed Web Systems  

---

## 1. Academic Integrity Declaration
I confirm that the code submitted in this repository represents my own work, designed to meet the architectural and functional requirements set out in the module brief. External libraries, tools, and referenced APIs have been documented below in compliance with University academic standards.

---

## 2. External APIs & Third-Party Services

### 2.1 The Heart Game API
* **Author / Provider:** Dr. Marc Conrad (University of Bedfordshire)
* **Endpoint:** `https://marcconrad.com/uob/heart/api.php`
* **Format:** JSON / REST (`out=json`)
* **Role in Project:** Provides dynamic heart matrix visual puzzle images (`question`) and single-digit solutions (`solution`).
* **Implementation Details:**
  * Called **strictly server-side** by `server/src/services/heart.service.js` using Axios.
  * The solution is concealed from the client to eliminate client-side cheating.
  * Wrapped with retry logic (2 attempts with exponential backoff) and an interoperability fallback cache to ensure uninterrupted gameplay if Dr. Conrad's server is unreachable.

---

## 3. Core Libraries & Frameworks

| Library / Tool | Version | Purpose in Heart Hunter | Reference / License |
| :--- | :--- | :--- | :--- |
| **Node.js** | 22.x | Runtime execution environment | OpenJS Foundation (MIT) |
| **Express.js** | 4.21.x | RESTful API server routing & middleware | OpenJS Foundation (MIT) |
| **React** | 18.3.x | Declarative user interface layer | Meta Open Source (MIT) |
| **Vite** | 6.x | Frontend build tool and development server | Evan You & Vite Contributors (MIT) |
| **Mongoose / MongoDB** | 8.9.x | Object Data Modeling (ODM) for database entities | MongoDB Inc. (Apache 2.0) |
| **Socket.io** | 4.8.x | Real-time WebSocket bidirectional event streaming | Damien Arrachegues & Socket.io (MIT) |
| **bcryptjs** | 2.4.x | Cryptographic password hashing (salt rounds: 10) | Daniel Schwarz (MIT) |
| **jsonwebtoken** | 9.0.x | Stateless Virtual Identity authentication tokens | Auth0 / Okta (MIT) |
| **cookie-parser** | 1.4.x | HTTP cookie parsing for `httpOnly` JWT cookies | Express.js (MIT) |
| **Helmet** | 8.0.x | HTTP security headers protection | Helmetjs (MIT) |
| **express-rate-limit** | 7.5.x | Brute-force and DoS protection for endpoints | Nathan Friedly (MIT) |
| **Axios** | 1.7.x | HTTP client for external Heart API communication | Matt Zabriskie (MIT) |
| **Tailwind CSS** | 3.4.x | Utility-first CSS styling framework | Tailwind Labs (MIT) |
| **Lucide React** | 0.475.x | Accessible vector iconography | Lucide Contributors (ISC) |
| **Jest & Supertest** | 29.x / 7.x | Automated unit, service, and integration testing | Meta / TJ Holowaychuk (MIT) |

---

## 4. Artificial Intelligence & Scaffolding Assistance Log
* **Assistance Used:** Antigravity AI Agent (Google DeepMind)
* **Scope of Assistance:**
  1. Automated boilerplate scaffolding according to the MERN plan folder hierarchy.
  2. Construction of automated Jest test suites for Supertest integration tests.
  3. Guidance on video presentation script timings and rubric adherence.
* **Verification & Customization:**
  * Every controller, model, route, service, and React component was reviewed, validated, and tested against local test suites and live API endpoints.
  * Complete control over business rules (3 lives, 10 rounds, level difficulty scaling, base 100 + time bonus + streak multiplier formula, hint deduction).
