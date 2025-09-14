from backend.app import app, db   # import app and db from your app.py

with app.app_context():   # important so SQLAlchemy knows about Flask app context
    db.create_all()
    print("Database created successfully!")


from backend.app import User, Complaint
from werkzeug.security import generate_password_hash
import os, datetime

BASE = os.path.dirname(os.path.abspath(__file__))
DB = os.path.join(BASE, 'campuscare.db')

with app.app_context():
    db.create_all()
    # Create demo users
    if not User.query.filter_by(email='admin@campus.local').first():
        admin = User(name='Admin', email='admin@campus.local', password_hash=generate_password_hash('admin123'), role='admin')
        db.session.add(admin)
    if not User.query.filter_by(email='student@campus.local').first():
        s = User(name='Student', email='student@campus.local', password_hash=generate_password_hash('student123'), role='student')
        db.session.add(s)
    db.session.commit()
    # Create sample complaints
    if Complaint.query.count() == 0:
        c1 = Complaint(title='Broken projector in A101', description='Projector not working since last week', department='academic', category='equipment', priority='High', status='Pending', created_by=2)
        c2 = Complaint(title='Leaky faucet in hostel B', description='Water leaking in bathroom', department='maintenance', category='plumbing', priority='Medium', status='In Progress', created_by=2)
        db.session.add_all([c1,c2])
        db.session.commit()
    print("DB initialized with demo data.")
