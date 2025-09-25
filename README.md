## Todo API (Express + Mongoose)

### Setup

1. Ensure MongoDB is running locally or provide a connection string.
2. Create a `.env` file in the project root:

```
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/todo_db
```

3. Install dependencies and start dev server:

```
npm install
npm run dev
```

### API

- GET `/health` → `{ status: 'ok' }`
- GET `/api/todos` → list todos, optional `?completed=true|false`
- GET `/api/todos/:id` → get one
- POST `/api/todos` → create `{ title, description?, completed?, dueDate? }`
- PATCH `/api/todos/:id` → update any fields
- DELETE `/api/todos/:id` → delete, returns 204


