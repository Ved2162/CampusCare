
CampusCare Fullstack - Updated Package

Contents:
- frontend/    -> Your updated frontend (keep the 'New folder' structure intact)
- backend/     -> Flask backend (app.py) + SQLite DB (created by init_db.py)
- init_db.py   -> Initializes DB with demo users and complaints
- requirements.txt

Run:
1. python -m venv venv
2. source venv/bin/activate  # Windows: venv\Scripts\activate
3. pip install -r requirements.txt
4. python init_db.py
5. python backend/app.py
6. Visit http://localhost:8080
