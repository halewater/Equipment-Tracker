# Equipment tracker

This is a small app to keep track of equipment and whether it's available, in use or in maintenance.
I used React + Material UI on the front, Express + MongoDB on the back. Status changes show up in
other open tabs right away (Socket.IO).

## Running it

You need Node and a MongoDB server running locally and Also MongoDB ATLAS to run outside local server.

Backend (port 5000):

```bash
cd backend
npm install
npm run dev
```
also create .env

Frontend (port 5173), in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Then open http://localhost:5173 and log in with `admin` / `password` (password is the password).

The login, database URL and session secret are all in `backend/.env`. The defaults are only
meant for local use, so change them if you put this anywhere else.

## Docker setup
To create docker image for backend run:
```bash
docker build -t my-backend ./backend
```
TO create docker image for frontend run:
```bash
docker build -t my-frontend ./frontend
```

To containerize backend run:
```bash
docker run -d -p 5000:5000 --env-file ./backend/.env --name backend-container my-backend
```
To containerize frontend run:
```bash
docker run -d -p 5173:5173 --name frontend-container my-frontend
```
(as there are no env variables)
