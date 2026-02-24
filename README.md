# AI-Based Automatic Classroom Allocation and Timetable Generation System (BCA Floors 7 & 8)

MERN stack project for automated timetable generation using a constraint-based greedy algorithm.

## Tech Stack
- Frontend: React + Bootstrap (Vite)
- Backend: Node.js + Express
- Database: MongoDB

## Folder Structure
- `backend/` Express API, MongoDB models, timetable generation service, seed script
- `frontend/` React app with admin + public timetable pages

## Backend Setup
1. `cd backend`
2. `cp .env.example .env`
3. Update `MONGO_URI` in `.env`
4. Install deps: `npm install`
5. Seed sample data: `npm run seed`
6. Run server: `npm run dev`

## Frontend Setup
1. `cd frontend`
2. Install deps: `npm install`
3. (Optional) Create `.env` and set `VITE_API_URL=http://localhost:5000/api`
4. Run: `npm run dev`

## API Endpoints
### Rooms
- `POST /api/rooms`
- `GET /api/rooms`
- `PUT /api/rooms/:id`
- `DELETE /api/rooms/:id`

### Classes
- `POST /api/classes`
- `GET /api/classes`
- `PUT /api/classes/:id`
- `DELETE /api/classes/:id`

### Subjects
- `POST /api/subjects`
- `GET /api/subjects`
- `PUT /api/subjects/:id`
- `DELETE /api/subjects/:id`

### Timetable
- `POST /api/generate`
- `GET /api/timetable`
- `GET /api/timetable/class/:className`
- `GET /api/timetable/room/:roomNumber`
- `DELETE /api/timetable`

## Timetable Generation Rules Implemented
- One room per slot, one class per slot
- Labs mapped to Lab rooms, Theory mapped to Classroom rooms
- Room capacity >= class strength
- Subject allocation repeated according to `hoursPerWeek`
- Week span: Monday to Saturday
- Slots/day: `09:00-10:00`, `10:00-11:00`, `11:00-12:00`, `01:00-02:00`, `02:00-03:00`

## Notes
- Public view available at `/public` route in frontend.
- Timetable entries are stored in MongoDB `timetableentries` collection.
