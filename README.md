# Test_repo

A simple **User Management REST API** built with FastAPI + SQLite.

## Endpoints

| Method | Path              | Description           |
| ------ | ----------------- | --------------------- |
| GET    | `/`               | Health check          |
| POST   | `/users`          | Create a new user     |
| GET    | `/users`          | List users (paginated)|
| GET    | `/users/{id}`     | Get user by id        |
| PUT    | `/users/{id}`     | Update user           |
| DELETE | `/users/{id}`     | Delete user           |

Interactive docs: `http://localhost:8000/docs`

## Setup

```bash
pip install -r requirements.txt
uvicorn main:app --reload
```

The SQLite database (`users.db`) is created automatically on first run.

## Example

```bash
# Create a user
curl -X POST http://localhost:8000/users \
  -H 'Content-Type: application/json' \
  -d '{"username":"alice","email":"alice@example.com","password":"hunter2hunter"}'

# List users
curl http://localhost:8000/users
```

## Project layout

```
main.py        # FastAPI app + routes
database.py    # SQLAlchemy engine/session
models.py      # User ORM model
schemas.py     # Pydantic request/response schemas
crud.py        # DB operations + password hashing
requirements.txt
```
