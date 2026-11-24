# Campus Maintenance Requests API (ICT251 Activity 7)

Express + PostgreSQL backend. Routes: GET /, GET /health, GET/POST /api/records, GET/PUT/DELETE /api/records/:id.

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env` and fill in `DATABASE_URL`.
3. `npm run db:setup` (creates the table, inserts 8 records only if the table is empty)
4. `npm start` then open http://localhost:3000
