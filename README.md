# SkillConnect - Graph Database App

SkillConnect is a full-stack application that represents relationships between users, skills, companies and projects using graph database concepts.

## Tech Stack

Frontend:
- React.js
- Vite
- CSS

Backend:
- Node.js
- Express.js

Database:
- CognoDB (Graph Database)
- Neo4j Driver

## Features

- User management
- Skill relationship mapping
- Company and project connections
- Graph visualization
- REST API integration
- Seed data support

## Project Structure


SkillConnect
│
├── client
│ └── React Frontend
│
└── server
└── Node Express Backend


## Installation

### Frontend Setup

```bash
cd client
npm install
npm run dev
Backend Setup
cd server
npm install
npm start
Environment Variables

Create .env file inside server folder:

DB_URI=bolt+s://<your-instance>.databases.cognodb.com
DB_USERNAME=cognodb
DB_PASSWORD=your_password
PORT=5000
Author

Rahul Sakaria

## Graph Data Model

```text
(User)
  │
  ├── HAS_SKILL ─────► (Skill)
  │
  ├── WORKED_ON ─────► (Project)
  │                        │
  │                        └── USES ─────► (Skill)
  │
  └── WORKS_AT ──────► (Company)
```

### Node Types

- User
- Skill
- Project
- Company

### Relationships

- User → HAS_SKILL → Skill
- User → WORKED_ON → Project
- User → WORKS_AT → Company
- Project → USES → Skill

## Screenshots

### Dashboard

![Dashboard](screenshots/Dashboard.png)

### Users

![Users](screenshots/User.png)


### Graph Connection

![Graph](screenshots/GraphConnections.png)