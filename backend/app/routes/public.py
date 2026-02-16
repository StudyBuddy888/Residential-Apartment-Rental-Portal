from flask import Blueprint, jsonify, request
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from sqlalchemy import func
from ..extensions import db
from ..models import User, Unit, Amenity, Booking

public_bp = Blueprint("public_bp", __name__, url_prefix="/api")


@public_bp.post("/auth/register")
def register():
    payload = request.get_json() or {}
    full_name = payload.get("full_name", "").strip()
    email = payload.get("email", "").strip().lower()
    password = payload.get("password", "")

    if not full_name or not email or not password:
        return jsonify({"error": "full_name, email and password are required"}), 400

    if User.query.filter(func.lower(User.email) == email).first():
        return jsonify({"error": "Email already registered"}), 409

    user = User(full_name=full_name, email=email, role="resident")
    user.set_password(password)
    db.session.add(user)
    db.session.commit()

    return jsonify({"message": "Registration successful"}), 201


@public_bp.post("/auth/login")
def login():
    payload = request.get_json() or {}
    email = payload.get("email", "").strip().lower()
    password = payload.get("password", "")

    user = User.query.filter(func.lower(User.email) == email).first()
    if not user or not user.check_password(password):
        return jsonify({"error": "Invalid credentials"}), 401

    token = create_access_token(identity=str(user.id), additional_claims={"role": user.role})
    return jsonify(
        {
            "access_token": token,
            "user": {
                "id": user.id,
                "full_name": user.full_name,
                "email": user.email,
                "role": user.role,
            },
        }
    )


@public_bp.get("/units")
def list_units():
    status = request.args.get("status")
    query = Unit.query
    if status:
        query = query.filter(Unit.status == status)

    units = query.all()
    output = []
    for unit in units:
        output.append(
            {
                "id": unit.id,
                "tower": unit.tower.name,
                "unit_number": unit.unit_number,
                "bedrooms": unit.bedrooms,
                "monthly_rent": unit.monthly_rent,
                "status": unit.status,
                "amenities": [a.name for a in unit.amenities],
            }
        )
    return jsonify(output)


@public_bp.get("/amenities")
def list_amenities():
    amenities = Amenity.query.all()
    return jsonify(
        [
            {"id": amenity.id, "name": amenity.name, "description": amenity.description}
            for amenity in amenities
        ]
    )


@public_bp.post("/bookings")
@jwt_required()
def create_booking():
    payload = request.get_json() or {}
    unit_id = payload.get("unit_id")
    message = payload.get("message", "")

    if not unit_id:
        return jsonify({"error": "unit_id is required"}), 400

    unit = Unit.query.get(unit_id)
    if not unit:
        return jsonify({"error": "Unit not found"}), 404

    booking = Booking(user_id=int(get_jwt_identity()), unit_id=unit.id, message=message, status="pending")
    db.session.add(booking)
    db.session.commit()

    return jsonify({"message": "Booking request submitted", "booking_id": booking.id}), 201


@public_bp.get("/bookings/me")
@jwt_required()
def my_bookings():
    user_id = int(get_jwt_identity())
    bookings = Booking.query.filter_by(user_id=user_id).order_by(Booking.created_at.desc()).all()

    return jsonify(
        [
            {
                "id": booking.id,
                "unit_number": booking.unit.unit_number,
                "tower": booking.unit.tower.name,
                "status": booking.status,
                "message": booking.message,
                "created_at": booking.created_at.isoformat(),
            }
            for booking in bookings
        ]
    )
