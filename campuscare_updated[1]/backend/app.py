from flask import Flask, request, jsonify, send_from_directory, g
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from flask_cors import CORS
import os, uuid, datetime
from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, 'campuscare.db')

app = Flask(__name__, static_folder='../frontend/New folder', static_url_path='')
CORS(app)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + DB_PATH
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

# Models
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120))
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(50), default='student')

class Complaint(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255))
    description = db.Column(db.Text)
    department = db.Column(db.String(120))
    category = db.Column(db.String(120))
    priority = db.Column(db.String(50), default='Low')
    status = db.Column(db.String(50), default='Pending')
    created_by = db.Column(db.Integer, db.ForeignKey('user.id'))
    created_at = db.Column(db.DateTime, default=datetime.datetime.utcnow)

# Simple token sessions (demo)
class Session(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'))
    token = db.Column(db.String(64), unique=True, index=True)
    created_at = db.Column(db.DateTime, default=datetime.datetime.utcnow)

def create_token():
    return uuid.uuid4().hex

def auth_required(fn):
    from functools import wraps
    @wraps(fn)
    def wrapper(*args, **kwargs):
        token = request.headers.get('Authorization') or request.args.get('token')
        if not token:
            return jsonify({'error':'Authorization required'}), 401
        s = Session.query.filter_by(token=token).first()
        if not s:
            return jsonify({'error':'Invalid token'}), 401
        g.user = User.query.get(s.user_id)
        return fn(*args, **kwargs)
    return wrapper

# Serve static frontend
@app.route('/')
def index():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/<path:path>')
def static_proxy(path):
    # serve other frontend files
    return send_from_directory(app.static_folder, path)

# Auth
@app.route('/api/register', methods=['POST'])
def register():
    data = request.json or {}
    name = data.get('name') or data.get('username') or ''
    email = data.get('email')
    password = data.get('password')
    if not email or not password:
        return jsonify({'error':'email and password required'}), 400
    if User.query.filter_by(email=email).first():
        return jsonify({'error':'email already exists'}), 400
    u = User(name=name, email=email, password_hash=generate_password_hash(password))
    db.session.add(u); db.session.commit()
    return jsonify({'message':'registered','user':{'id':u.id,'email':u.email,'name':u.name}}), 201

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json or {}
    email = data.get('email') or data.get('username')
    password = data.get('password')
    u = User.query.filter((User.email==email)|(User.name==email)).first()
    if not u or not check_password_hash(u.password_hash, password):
        return jsonify({'error':'invalid credentials'}), 401
    token = create_token()
    s = Session(user_id=u.id, token=token)
    db.session.add(s); db.session.commit()
    return jsonify({'token':token,'user':{'id':u.id,'email':u.email,'name':u.name}})

@app.route('/api/logout', methods=['POST'])
@auth_required
def logout():
    token = request.headers.get('Authorization') or request.json.get('token')
    Session.query.filter_by(token=token).delete()
    db.session.commit()
    return jsonify({'message':'logged out'})

# Complaints CRUD
@app.route('/api/complaints', methods=['GET','POST'])
def complaints():
    if request.method=='GET':
        status = request.args.get('status')
        dept = request.args.get('department')
        q = Complaint.query
        if status: q = q.filter_by(status=status)
        if dept: q = q.filter_by(department=dept)
        items = q.order_by(Complaint.created_at.desc()).all()
        return jsonify([{
            'id':c.id,'title':c.title,'description':c.description,'department':c.department,
            'category':c.category,'priority':c.priority,'status':c.status,'created_by':c.created_by,
            'created_at':c.created_at.isoformat()
        } for c in items])
    else:
        data = request.json or {}
        title = data.get('title')
        description = data.get('description')
        department = data.get('department')
        category = data.get('category')
        priority = data.get('priority','Low')
        created_by = data.get('created_by')
        if not title or not description:
            return jsonify({'error':'title and description required'}), 400
        c = Complaint(title=title, description=description, department=department, category=category, priority=priority, created_by=created_by)
        db.session.add(c); db.session.commit()
        return jsonify({'message':'created','id':c.id}), 201

@app.route('/api/complaints/<int:cid>', methods=['GET','PUT','DELETE'])
def complaint_detail(cid):
    c = Complaint.query.get_or_404(cid)
    if request.method=='GET':
        return jsonify({'id':c.id,'title':c.title,'description':c.description,'status':c.status,'priority':c.priority,'department':c.department})
    elif request.method=='PUT':
        data = request.json or {}
        c.title = data.get('title', c.title)
        c.description = data.get('description', c.description)
        c.status = data.get('status', c.status)
        c.priority = data.get('priority', c.priority)
        db.session.commit()
        return jsonify({'message':'updated'})
    else:
        db.session.delete(c); db.session.commit()
        return jsonify({'message':'deleted'})

@app.route('/api/users/me')
@auth_required
def users_me():
    u = g.user
    return jsonify({'id':u.id,'name':u.name,'email':u.email,'role':u.role})

if __name__=='__main__':
    # Ensure DB exists
    if not os.path.exists(DB_PATH):
        print("Database not found. Run 'python init_db.py' to create it.")
    app.run(host='0.0.0.0', port=8080, debug=True)
