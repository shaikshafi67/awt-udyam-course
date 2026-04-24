## AWT Course Learning Projects

This repository contains three small projects. Below are the setup steps I followed for each.

### Prerequisites

- Node.js (LTS)
- npm
- A MongoDB connection string for the blog API (local or Atlas)

---

## 1) blog-api (Express + MongoDB)

### What I did

1. Install dependencies.
2. Create a `.env` file with the required variables.
3. Start the server with nodemon.
4. Test the auth routes.

### What I built

- User registration API with password hashing (Mongoose + bcrypt).
- Basic auth route wiring (`/auth/register`, `/auth/test`).

### Setup

```bash
cd blog-api
npm install
```

Create a `.env` file in `blog-api/`:

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.mongodb.net/blog
```

Run the server:

```bash
npm start
```

### Test routes

- `POST /auth/register` with JSON `{ "name": "", "email": "", "password": "" }`
- `GET /auth/test`

---

## 2) book-app-firestore (React + Firebase)

### What I did

1. Create a Firebase project and a web app.
2. Add Firestore in test mode.
3. Paste Firebase config in `src/firebase.js`.
4. Install dependencies and run Vite.

### What I built

- Student manager CRUD UI (add, edit, delete, list students).
- Firestore collection `students` with real-time updates after actions.

### Setup

```bash
cd book-app-firestore
npm install
```

Firebase steps:

1. Firebase Console -> Create project.
2. Add a Web app and copy `firebaseConfig`.
3. Paste it into `src/firebase.js`.
4. Firestore Database -> Create database -> Start in test mode.

Run the app:

```bash
npm run dev
```

Open `http://localhost:5173`.

### Deployment (Firebase Hosting)

```bash
npm run build
```

If the Firebase CLI is not installed:

```bash
npm install -g firebase-tools
```

Initialize hosting and deploy:

```bash
firebase login
firebase init hosting
firebase deploy
```

Notes:

- Use `dist` as the public directory.
- Configure as a single-page app when prompted.

---

## 3) clock-app (React + Vite)

### What I did

1. Create a Vite React app.
2. Build the clock components.
3. Run the dev server.

### What I built

- Stopwatch-style timer with lap recording (`ClockPage`).
- `useRef` demo for input focus and render count (`TextRef`).

### Setup

```bash
cd clock-app
npm install
npm run dev
```

Open `http://localhost:5173`.
