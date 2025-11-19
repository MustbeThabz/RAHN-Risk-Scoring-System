# 📘 **RAHN Risk Scoring System**

A lightweight, secure risk-scoring microservice built with **Node.js**, **Express**, **HMAC hashing**, and **PostgreSQL**.
This project is part of the **RAHN Technical Assessment (Web Development Track)** and demonstrates:

* backend architecture
* secure risk scoring logic
* HMAC-based watchlist detection
* triage task automation
* logging
* frontend UI
* PostgreSQL ERD-based schema
* best practices for APIs

---

## 🚀 Features

### **1. Risk Scoring Engine**

* Computes a risk score based on:

  * name length
  * watchlist match
  * external flags (optional)
  * rules metadata

### **2. Watchlist with HMAC Hashing**

* No raw PII stored
* HMAC-SHA256 hashing
* Secure matching
* Admin import support

### **3. Request Logging**

Every request is stored:

* hashed name
* IP address
* client ID
* risk score
* applied rules

### **4. Triage Tasks**

Automatically created when score ≥ 60.

### **5. Clean UI**

A simple Bootstrap UI to:

* enter a name
* get risk score
* show request ID

### **6. PostgreSQL Database Schema**

Designed using:

* uuid-ossp
* pgcrypto
* JSONB storage
* proper foreign keys
* indexes for speed

---

## 📦 **Technology Stack**

| Layer    | Technology                                      |
| -------- | ----------------------------------------------- |
| Backend  | Node.js, Express.js                             |
| Security | HMAC (SHA-256), API Keys, Helmet, Rate-Limiting |
| Logging  | Custom logger + request logs                    |
| Frontend | HTML + Bootstrap                                |
| Database | PostgreSQL (uuid-ossp + pgcrypto)               |

---

# 🏗 **Architecture Overview**

```
┌──────────────────────────┐
│        Frontend UI       │
│   /public/index.html     │
└─────────────┬────────────┘
              │
              ▼
┌──────────────────────────┐
│     Express Server       │
│  server.js               │
└─────────────┬────────────┘
              │
    ┌─────────┼─────────┐
    ▼         ▼         ▼
routes/   services/  middleware/
risk.js   riskEngine.js validate.js
          store.js       auth.js
          logger.js
```

**Database Layer (PostgreSQL)**

* api_clients
* rules
* watchlist
* risk_requests
* triage_tasks
* audit_logs

---

# 🗄 **ERD Diagram**

Include your exported pgAdmin ERD PNG in the repo as:

```
/docs/erd.png
```

Reference it here:

```
![ERD](docs/erd.png)
```

---

# 🛠 **Installation**

### 1️⃣ Clone repo

```bash
git clone https://github.com/MustbeThabz/RAHN-Risk-Scoring-System.git
cd RAHN-Risk-Scoring-System
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Create `.env` file

```
PORT=3000
HMAC_SECRET=your_secret_here
API_KEY=local-dev-key
DATA_DIR=./data
```

### 4️⃣ Run server

```bash
node server.js
```

---

# 🗂 Folder Structure

```
RAHN/
 ├── routes/
 │    └── risk.js
 ├── middleware/
 │    ├── validate.js
 │    └── auth.js
 ├── services/
 │    ├── riskEngine.js
 │    ├── logger.js
 │    └── store.js
 ├── public/
 │    ├── index.html
 │    └── client.js
 ├── data/
 │    ├── watchlist.json
 │    ├── requests.json
 │    └── triage.json
 ├── server.js
 ├── package.json
 └── README.md
```

---

# 🔐 Security Features

* **HMAC-SHA256** hashing for PII
* **Helmet** for HTTP header protection
* **Rate limiter** for abuse prevention
* **API key middleware** (optional)
* **No raw names stored** (unless policy allows)

---

# 🔍 API Documentation

### **POST /api/risk-score**

**Request Body**

```json
{
  "name": "John Doe"
}
```

**Response**

```json
{
  "riskScore": 70,
  "reason": "Matched watchlist entry",
  "requestId": "uuid-value"
}
```

---

# 📄 PostgreSQL Schema (DDL)

The full SQL file is included in:

```
/docs/schema.sql
```

---

# 🧪 Testing (Optional)

```bash
npm test
```

---

# 🧩 Future Improvements

* JWT authentication
* Admin dashboard (React)
* Bulk watchlist import
* Docker deployment

---

# 👨‍💻 Author

**Tebogo Dipale**

* GitHub: [https://github.com/MustbeThabz](https://github.com/MustbeThabz)
* LinkedIn: [https://www.linkedin.com/in/tebogo-dipale-4bb996a2/](https://www.linkedin.com/in/tebogo-dipale-4bb996a2/)

---

# 📜 License

MIT License

---
