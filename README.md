# Certificate Inventory System

Full stack certificate inventory application.

## Tech Stack
Backend: Rust (Axum) + PostgreSQL + SQLx + TLS  
Frontend: Next.js

---

## Backend Setup

1. Navigate to backend folder

```bash
cd backend
```

2. Set environment variable

```bash
DATABASE_URL=postgres://postgres:password@localhost:5432/certificates
```

3. Run the server

```bash
cargo run
```

Server runs at:
https://localhost:8080

---

## Frontend Setup

```bash
cd frontend
```

Install dependencies

```bash
npm install
```

Run development server

```bash
npm run dev
```

Frontend runs at:
http://localhost:3000

---

## API Endpoints

- GET /certificates  
- POST /certificates  
- GET /certificates/:id

---

## Notes

The backend API uses HTTPS with self-signed TLS certificates (cert.pem, key.pem).
