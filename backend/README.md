# Backend Guide

The backend is an Express API using MongoDB through Mongoose.

## Folders

- `config`: setup code for external services such as MongoDB and Cloudinary.
- `controllers`: functions that receive a request, talk to models, and send a response.
- `middleware`: reusable checks that run before controllers, such as auth and id validation.
- `models`: Mongoose schemas for users, profiles, posts, projects, connections, and notifications.
- `routes`: URL definitions that connect HTTP methods to controller functions.

## Request Flow

```text
server.js -> routes -> middleware -> controllers -> models -> database
```

When you add a feature, start with the data shape in `models`, write the action in `controllers`, then expose it in `routes`.
