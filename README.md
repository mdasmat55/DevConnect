# DevConnect

DevConnect is a MERN-style developer networking app with a React frontend and an Express/MongoDB backend.

## Project Map

```text
DevConnect/
  backend/                  Express API
    config/                 Database and Cloudinary setup
    controllers/            Request handlers and business logic
    middleware/             Auth, uploads, and id validation
    models/                 Mongoose schemas
    routes/                 API route definitions
    server.js               Backend entry point

  frontend/                 React app built with Vite
    src/
      components/           Reusable UI pieces
        post/               Post form and post card components
        project/            Project card components
      pages/                Full route screens
      routes/               React Router route list
      services/             API client setup
      utils/                Small frontend helpers
      App.jsx               App shell
      main.jsx              React entry point
```

## How To Run

Install dependencies once in each app:

```bash
cd backend
npm install

cd ../frontend
npm install
```

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

## Where To Add New Code

- Add backend endpoints in this order: `models`, `controllers`, then `routes`.
- Add full frontend screens in `frontend/src/pages`.
- Add reusable UI in `frontend/src/components`.
- Add API setup or shared request helpers in `frontend/src/services`.
- Keep CSS work in `frontend/src/index.css` until you decide to split styles later.
