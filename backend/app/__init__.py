import os
from flask import Flask, jsonify
from flask_cors import CORS
from .extensions import db, jwt, migrate
from .seed import seed_data
from .routes.public import public_bp
from .routes.admin import admin_bp


def create_app() -> Flask:
    app = Flask(__name__)

    app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv(
        "DATABASE_URL", "postgresql+psycopg2://portal_user:portal_pass@localhost:5432/apartment_portal"
    )
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
    app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY", "dev-secret")

    cors_origins = os.getenv("CORS_ORIGINS", "http://localhost:4200").split(",")
    CORS(app, resources={r"/api/*": {"origins": cors_origins}})

    db.init_app(app)
    jwt.init_app(app)
    migrate.init_app(app, db)

    app.register_blueprint(public_bp)
    app.register_blueprint(admin_bp)

    @app.get("/api/health")
    def health():
        return jsonify({"status": "ok"})

    with app.app_context():
        db.create_all()
        seed_data()

    return app
