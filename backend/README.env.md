# Backend environment setup

The backend requires a **.env** file.

1. Copy `.env.example` to `.env`
2. Fill in values (at minimum `MONGO_URI` and `JWT_SECRET`).

Example:
- `MONGO_URI=mongodb://127.0.0.1:27017/tasks_assignment`
- `JWT_SECRET=replace_me_with_a_long_random_secret`
