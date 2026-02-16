from datetime import date
from flask import Blueprint, jsonify, request
from ..auth import role_required
from ..extensions import db
from ..models import User, Tower, Unit, Amenity, Booking, Lease

admin_bp = Blueprint("admin_bp", __name__, url_prefix="/api/admin")


@admin_bp.get("/towers")
@role_required("admin")
def get_towers():
    towers = Tower.query.all()
    return jsonify([
        {"id": tower.id, "name": tower.name, "address": tower.address}
        for tower in towers
    ])


@admin_bp.post("/towers")
@role_required("admin")
def create_tower():
    payload = request.get_json() or {}
    name = payload.get("name", "").strip()
    address = payload.get("address", "").strip()

    if not name or not address:
        return jsonify({"error": "name and address are required"}), 400

    tower = Tower(name=name, address=address)
    db.session.add(tower)
    db.session.commit()
    return jsonify({"message": "Tower created", "id": tower.id}), 201


@admin_bp.get("/units")
@role_required("admin")
def get_units():
    units = Unit.query.all()
    return jsonify([
        {
            "id": unit.id,
            "tower_id": unit.tower_id,
            "tower": unit.tower.name,
            "unit_number": unit.unit_number,
            "bedrooms": unit.bedrooms,
            "monthly_rent": unit.monthly_rent,
            "status": unit.status,
        }
        for unit in units
    ])


@admin_bp.post("/units")
@role_required("admin")
def create_unit():
    payload = request.get_json() or {}

    required = ["tower_id", "unit_number", "bedrooms", "monthly_rent"]
    if any(key not in payload for key in required):
        return jsonify({"error": "tower_id, unit_number, bedrooms, monthly_rent are required"}), 400

    unit = Unit(
        tower_id=payload["tower_id"],
        unit_number=payload["unit_number"],
        bedrooms=payload["bedrooms"],
        monthly_rent=payload["monthly_rent"],
        status=payload.get("status", "available"),
    )
    db.session.add(unit)
    db.session.commit()
    return jsonify({"message": "Unit created", "id": unit.id}), 201


@admin_bp.patch("/units/<int:unit_id>")
@role_required("admin")
def update_unit(unit_id: int):
    unit = Unit.query.get(unit_id)
    if not unit:
        return jsonify({"error": "Unit not found"}), 404

    payload = request.get_json() or {}
    for field in ["unit_number", "bedrooms", "monthly_rent", "status", "tower_id"]:
        if field in payload:
            setattr(unit, field, payload[field])

    db.session.commit()
    return jsonify({"message": "Unit updated"})


@admin_bp.delete("/units/<int:unit_id>")
@role_required("admin")
def delete_unit(unit_id: int):
    unit = Unit.query.get(unit_id)
    if not unit:
        return jsonify({"error": "Unit not found"}), 404

    db.session.delete(unit)
    db.session.commit()
    return jsonify({"message": "Unit deleted"})


@admin_bp.get("/amenities")
@role_required("admin")
def get_amenities():
    amenities = Amenity.query.all()
    return jsonify([
        {"id": amenity.id, "name": amenity.name, "description": amenity.description}
        for amenity in amenities
    ])


@admin_bp.post("/amenities")
@role_required("admin")
def create_amenity():
    payload = request.get_json() or {}
    name = payload.get("name", "").strip()
    description = payload.get("description", "").strip()

    if not name:
        return jsonify({"error": "name is required"}), 400

    amenity = Amenity(name=name, description=description)
    db.session.add(amenity)
    db.session.commit()
    return jsonify({"message": "Amenity created", "id": amenity.id}), 201


@admin_bp.get("/bookings")
@role_required("admin")
def get_bookings():
    bookings = Booking.query.order_by(Booking.created_at.desc()).all()
    return jsonify([
        {
            "id": booking.id,
            "resident": booking.user.full_name,
            "email": booking.user.email,
            "unit_number": booking.unit.unit_number,
            "tower": booking.unit.tower.name,
            "status": booking.status,
            "message": booking.message,
            "created_at": booking.created_at.isoformat(),
        }
        for booking in bookings
    ])


@admin_bp.patch("/bookings/<int:booking_id>")
@role_required("admin")
def update_booking_status(booking_id: int):
    payload = request.get_json() or {}
    new_status = payload.get("status", "").strip().lower()

    if new_status not in ["approved", "declined"]:
        return jsonify({"error": "status must be approved or declined"}), 400

    booking = Booking.query.get(booking_id)
    if not booking:
        return jsonify({"error": "Booking not found"}), 404

    booking.status = new_status
    if new_status == "approved":
        booking.unit.status = "booked"
        lease = Lease.query.filter_by(booking_id=booking.id).first()
        if not lease:
            db.session.add(
                Lease(
                    booking_id=booking.id,
                    start_date=date.today(),
                    end_date=None,
                    monthly_amount=booking.unit.monthly_rent,
                )
            )

    db.session.commit()
    return jsonify({"message": f"Booking {new_status}"})


@admin_bp.get("/tenants")
@role_required("admin")
def get_tenants():
    tenants = User.query.filter_by(role="resident").all()
    return jsonify([
        {"id": tenant.id, "full_name": tenant.full_name, "email": tenant.email}
        for tenant in tenants
    ])


@admin_bp.get("/reports/occupancy")
@role_required("admin")
def occupancy_report():
    total_units = Unit.query.count()
    occupied_units = Unit.query.filter_by(status="booked").count()
    available_units = Unit.query.filter_by(status="available").count()

    occupancy_rate = (occupied_units / total_units * 100) if total_units else 0

    return jsonify(
        {
            "total_units": total_units,
            "occupied_units": occupied_units,
            "available_units": available_units,
            "occupancy_rate": round(occupancy_rate, 2),
        }
    )


@admin_bp.get("/reports/payments/mock")
@role_required("admin")
def payment_report_mock():
    leases = Lease.query.all()
    data = []
    for lease in leases:
        data.append(
            {
                "tenant": lease.booking.user.full_name,
                "unit_number": lease.booking.unit.unit_number,
                "monthly_amount": lease.monthly_amount,
                "status": "paid",
            }
        )

    return jsonify({"count": len(data), "payments": data})
