from .extensions import db
from .models import User, Tower, Unit, Amenity


def seed_data() -> None:
    if User.query.first():
        return

    admin = User(full_name="System Admin", email="admin@portal.com", role="admin")
    admin.set_password("admin123")

    resident = User(full_name="Demo Resident", email="resident@portal.com", role="resident")
    resident.set_password("resident123")

    tower = Tower(name="Tower A", address="100 Main St")

    gym = Amenity(name="Gym", description="24x7 fitness center")
    pool = Amenity(name="Pool", description="Temperature controlled pool")
    parking = Amenity(name="Parking", description="Covered parking slots")

    u1 = Unit(tower=tower, unit_number="A-101", bedrooms=1, monthly_rent=1200, status="available")
    u2 = Unit(tower=tower, unit_number="A-102", bedrooms=2, monthly_rent=1600, status="available")
    u3 = Unit(tower=tower, unit_number="A-201", bedrooms=2, monthly_rent=1750, status="booked")
    u4 = Unit(tower=tower, unit_number="A-301", bedrooms=3, monthly_rent=2200, status="available")

    u1.amenities.extend([gym, parking])
    u2.amenities.extend([gym, pool, parking])
    u3.amenities.extend([pool])
    u4.amenities.extend([gym, pool, parking])

    db.session.add_all([admin, resident, tower, gym, pool, parking, u1, u2, u3, u4])
    db.session.commit()
