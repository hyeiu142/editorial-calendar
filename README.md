# Social Media Editorial Calendar

A full-stack content planning dashboard for scheduling and managing social media posts across multiple platforms. Plan, draft, and organize your content with a chronological list view and a 4-week calendar grid.

![License](https://img.shields.io/badge/license-BSD--3--Clause-blue.svg)
![Python](https://img.shields.io/badge/python-3.10%2B-brightgreen)
![Node](https://img.shields.io/badge/node-18%2B-brightgreen)

---

## Features

- 📅 **Schedule Posts** — Add posts with title, platform, date/time, and content draft
- 📋 **List View** — Chronological list of all upcoming posts
- 🗓️ **Week Grid** — 4-week calendar grid showing posts at a glance
- ✏️ **Edit & Delete** — Full CRUD for all scheduled posts
- 🏷️ **Platform Support** — Facebook, LinkedIn, Twitter/X, Instagram, YouTube, TikTok
- 🌙 **Dark UI** — Premium dark-mode interface

---

## Tech Stack

### Backend
- **FastAPI** — ASGI web framework for Python
- **Uvicorn** — ASGI server
- **SQLAlchemy** — ORM for database access
- **Pydantic** — Data validation and serialization
- **SQLite** — Embedded relational database (via Python stdlib)

### Frontend
- **React** — UI component library
- **Vite** — Build tool and development server
- **Tailwind CSS** — Utility-first CSS framework
- **Lucide React** — Icon library
- **Day.js** — Lightweight date manipulation library

---

## Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+

### 1. Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`.  
Interactive API docs: `http://localhost:8000/docs`

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/posts` | List all posts (sorted by date) |
| `POST` | `/api/posts` | Create a new post |
| `PUT` | `/api/posts/{id}` | Update a post |
| `DELETE` | `/api/posts/{id}` | Delete a post |

---

## Open Source Components & Licenses

This project is released under the **BSD 3-Clause License**.  
The following open-source components are used:

### Backend

| Component | Version | License | Homepage |
|-----------|---------|---------|----------|
| **FastAPI** | 0.111.0 | MIT | https://fastapi.tiangolo.com |
| **Uvicorn** | 0.29.0 | BSD 3-Clause | https://www.uvicorn.org |
| **SQLAlchemy** | 2.0.30 | MIT | https://www.sqlalchemy.org |
| **Pydantic** | 2.7.1 | MIT | https://docs.pydantic.dev |

### Frontend

| Component | Version | License | Homepage |
|-----------|---------|---------|----------|
| **React** | 18 | MIT | https://react.dev |
| **Vite** | 5 | MIT | https://vitejs.dev |
| **Tailwind CSS** | 4 | MIT | https://tailwindcss.com |
| **Lucide React** | latest | ISC | https://lucide.dev |
| **Day.js** | latest | MIT | https://day.js.org |

---

## License

This project is licensed under the **BSD 3-Clause License** — see the [LICENSE](./LICENSE) file for details.
