# URL Shortener 🔗

<div align="center">

![URL Shortener](https://i.postimg.cc/dQpbgQ8R/Quick-Short-URL.png)

[![React](https://img.shields.io/badge/React-18.2.0-blue)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-green)](https://nodejs.org/)
[![Supabase](https://img.shields.io/badge/Database-Supabase-orange)](https://supabase.com/)

</div>

## 🚀 Quick Start

```bash
# Backend
cd backend && npm install
npm run dev

# Frontend (new terminal)
cd frontend && npm install  
npm run dev
```

Visit: **http://localhost:3000**

## 📋 Setup

1. **Add to `.env`:**
```env
SUPABASE_URL=your-project-url
SUPABASE_ANON_KEY=your-anon-key
PORT=5000
```

2. **Run SQL in Supabase:**
```sql
CREATE TABLE urls (
    id BIGSERIAL PRIMARY KEY,
    original_url TEXT NOT NULL,
    short_code VARCHAR(10) UNIQUE NOT NULL,
    clicks INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW()
);
```

## 🛠️ Tech Stack

- **Frontend:** React, Bootstrap 5, Vite
- **Backend:** Node.js, Express, Supabase

## 📸 Screenshot

![App Screenshot](https://i.postimg.cc/dQpbgQ8R/Quick-Short-URL.png)

*Replace with your actual screenshot URL*

---

<div align="center">

**Happy URL Shortening!** 🎉

</div>
