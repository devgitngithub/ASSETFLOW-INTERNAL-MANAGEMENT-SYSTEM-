# AssetFlow

An internal asset management system I built for the SGCA Technologies internship assignment.

## What it does

Admins can add company assets (laptops, monitors, chairs etc.), assign them to employees, track their status and see a dashboard overview. Built with the MERN stack.

## Tech used

- **Frontend** – React, Axios, react-hot-toast
- **Backend** – Node.js, Express
- **Database** – MongoDB with Mongoose

## How to run

Make sure MongoDB is running locally first.

**Backend:**
```bash
cd backend
npm install
npm run dev
```
Runs on port 5000.

**Frontend:**
```bash
cd frontend
npm install
npm start
```
Runs on port 3000.

## Load sample data (optional)

```bash
mongosh assetflow seed.js
```

Or import `db_export.json` via MongoDB Compass.

## API

| Method | Route | What it does |
|--------|-------|-------------|
| GET | /api/assets | list all assets |
| POST | /api/assets | add new asset |
| PUT | /api/assets/:id | update asset |
| DELETE | /api/assets/:id | delete |
| PATCH | /api/assets/:id/damage | mark damaged |
| POST | /api/allocations/allocate | assign to employee |
| POST | /api/allocations/return/:id | return asset |
| GET | /api/allocations/history | view log |
| GET | /api/dashboard/stats | overview counts |

## Notes / Assumptions

- No login system — single admin view (out of scope)
- Employee names are just plain text strings, no employee records
- Damaged assets stay damaged unless you manually edit them back via the Edit button
- Serial numbers must be unique across all assets
- History keeps the last 50 events in the UI (all stored in DB)
