# Comments System
Frontend: http://localhost:5173
Backend: http://127.0.0.1:8000/api/comments/


## Backend
Django + Django REST Framework

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
## Frontend
React (Vite)

```bash
cd frontend
npm install
npm run dev
```

## Load Sample Comments

```bash
python manage.py seed_comments --file path/to/comments.json
```

## Features
- List comments
- Add comment
- Edit comment
- Delete comment
