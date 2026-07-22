# Frontend Guide

The frontend is a React app built with Vite.

## Folders

- `components`: reusable UI that can appear on more than one page.
- `pages`: route-level screens such as `Home`, `Profile`, and `Login`.
- `routes`: the app route table. Start here to see which URL opens which page.
- `services`: shared API setup. `api.js` attaches the backend URL and auth token.
- `utils`: small helper functions that do not render UI.

## Reading The App

Start with `main.jsx`, then `App.jsx`, then `routes/AppRoutes.jsx`. From there, open the page component for the route you care about.
