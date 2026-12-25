# Serband Calendar

[Читать на русском](README.ru.md)

## Description
A web application designed to accurately model and visualize a unique calendar system created for an author's fantasy setting.

## Demo
![controls_demo](./assets/controls.gif)
![changing_date_demo](./assets/changing_date.gif)

## How to run

### Prerequisites
- Developed and tested with Python 3.14 and Node.js 24

### Setup
```bash
git clone https://github.com/dillank82/serband-calendar.git
cd serband-calendar
```

### Frontend (the calendar)
```bash
cd frontend
npm i
cp .env.example .env             # Windows: copy .env.example .env
npm run dev
```

The app opens at `http://localhost:5173`. The calendar works on its own, without the backend.

### Backend (optional: admin authorization)
Only needed for the login page and the admin panel. Run it in a second terminal:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env             # Windows: copy .env.example .env
```

Set `SECRET_KEY` in `.env` (generate one with `python -c "import secrets; print(secrets.token_urlsafe(32))"`), then create the tables and the admin account:

```bash
python -m scripts.init_db
python -m scripts.create_admin
fastapi dev app/main.py
```

The API runs at `http://127.0.0.1:8000` (interactive docs at `/docs`). `VITE_API_URL` in the frontend `.env` must point to this address, and the frontend address must be listed in `CORS_ORIGINS` of the backend `.env`.

### Tests
```bash
# backend (with the virtual environment activated)
cd backend
pytest

# frontend
cd ../frontend
npm test
```

## Tech stack
- **Frontend:** HTML5, CSS3, JavaScript(ES6+), TypeScript, React, React Router, Vite, Vitest, React Testing Library.
- **Backend:** Python, FastAPI, Pydantic, PyJWT, SQLAlchemy, SQLite, pytest.

## Motivation
This application was created to automate calculations on the calendar from the D&D setting. The calendar contains non-constant days (analogous to a leap year), as well as moving holidays that are not taken into account in the numerical count of days within a month. The application automates the simulation, providing accurate data and visualization in a familiar and understandable style.

## Features
- The application is based on a custom class that implements the date abstraction. The timeline within the class is based on an absolute day counter;
- Using React Context to inject global state (the current date and the authorization state), which avoids prop drilling and ensures reactive synchronization of components;
- An algorithmic visualization of a calendar grid includes adding empty cells to the month so that the days match the days of the week, and dynamically handles non-numeric days so that they do not increase the number of following days;
- The calendar form is adaptive due to the use of css grid;
- Admin authorization: a FastAPI backend issues JWT tokens, and every protected request is verified against the database; the client checks its session via the /me endpoint;
- Protected routes are implemented with React Router loaders; network failures are separated from rejected tokens and lead to an error page with a retry button instead of logging the admin out;
- Critical logic is covered by unit tests on both sides (Vitest for the client, pytest for the server).

## Challenges
- Implementing a simulation approach through iterative modeling to calculate the dates of transitional holidays;
- Switches are complex reactive components that handle various mouse events and transform for easy navigation through the calendar.

## The calendar system used
### Basic principles
A year consists of 12 months of 30 days each, which are denoted by numerals.
A year begins with the first month of spring.
Months: Ngakuru, Ngawari, Ngaere, Raumati, Moana, Marae, Ngahuru, Rau, Vai, Puru, Tahou, Tangata.
There are 7 days in a week: Tai, Rua, Toru, Va, Rima, Ono, Vitu.
### Non-numeric days
The additional 5 days are the days of spring and autumn equinoxes, summer and winter solstices, as well as the day for celebrating the New Year (the first day of the year).
An analogue of a leap year: once every 4 years, there is an extra day, the day when the moon and the sun switch places (the last day of the year).
### Holiday transition cycles
The first spring equinox after 9 Ngakuru. Cycle: after 10 years - after 8 Ngakuru, after another 91 years again after 8 Ngakuru.
The first summer solstice after 10 Raumati. Cycle: after 53 years - after 9 Raumati, after another 60 years again after 9 Raumati.
The first autumn equinox after 2 Ngahuru. Cycle: after 19 years - after 3 Ngahuru, after another 9 years - after 1 Ngahuru, and after another 9 years - after 3 Ngahuru, and after 18 years more - after 1 Ngahuru.
The first winter solstice after 11 Puru. Cycle: after 16 years - after 12 Puru, after another 31 years again after 12 Puru.

## How-to
### Choose a month
You can switch the month using the arrow buttons or scroll the mouse wheel on the month name. Clicking on the month name expands the element, displaying the names of the neighboring months.
### Choose a year
You can switch the year using the arrow buttons. When you click on the year, you can scroll or use it to enter a number.

## Future
### Short-term
Planning to improve the date selection methods for convenience and visual stabilization (functionally and stylistically).
### Long-term
Planning to implement responsive layout; admin panel interface for updating the current date, adding events directly to the calendar; authorizing users to add their local events/notes to the calendar.