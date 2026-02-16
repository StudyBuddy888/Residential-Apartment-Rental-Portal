# Residential Apartment Rental Portal

Full-stack mini project with:
- Angular 20 frontend (resident + admin views)
- Flask REST API backend with JWT auth
- PostgreSQL persistence
- Docker Compose deployment

## Project Structure

```text
.
|-- frontend/
|-- backend/
|-- docker-compose.yml
|-- README.md
```

## Features

- Resident:
  - Register and login
  - Browse units and amenities
  - Submit booking requests
  - Track booking status
- Admin:
  - Manage towers, units, and amenities
  - Approve or decline bookings
  - View tenant list
  - View occupancy and mock payment report

## Demo Credentials

- Admin:
  - Email: `admin@portal.com`
  - Password: `admin123`
- Resident:
  - Email: `resident@portal.com`
  - Password: `resident123`

## Run with Docker

```bash
docker compose up --build
```

Apps:
- Frontend: `http://localhost:4200`
- Backend API: `http://localhost:5000/api`

## Local Development

### Backend

```bash
cd backend
python -m venv .venv
. .venv/Scripts/activate  # Windows PowerShell: .venv\Scripts\Activate.ps1
pip install -r requirements.txt
python run.py
```

### Frontend

```bash
cd frontend
npm install
npm start
```

## Important Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/units`
- `GET /api/amenities`
- `POST /api/bookings`
- `GET /api/bookings/me`
- `GET /api/admin/bookings`
- `PATCH /api/admin/bookings/<id>`
- `GET /api/admin/reports/occupancy`
- `GET /api/admin/reports/payments/mock`

## Notes

- DB tables are auto-created at startup.
- Seed data includes demo users, 1 tower, 4 units, and amenities.
- Mock payment report is intentionally simulated for demo purposes.
