import random
from datetime import date

from app.database.session import SessionLocal

from app.modules.satellite.models import Satellite
from app.modules.satellite.status import SatelliteStatus

def clamp(value, minimum=0, maximum=100):
    return max(minimum, min(maximum, value))


def calculate_age(launch_date):

    if launch_date is None:
        return 5

    today = date.today()

    age = today.year - launch_date.year

    return max(age, 0)

def generate_values(age):

    battery = clamp(
        100 - age * random.uniform(1.5, 2.5)
    )

    fuel = clamp(
        100 - age * random.uniform(2.0, 3.5)
    )

    radiation = clamp(
        age * random.uniform(1.0, 2.0)
    )

    signal = clamp(
        battery - random.uniform(0, 15)
    )

    health = clamp(
        (
            battery * 0.40
            + fuel * 0.30
            + signal * 0.30
        )
    )

    if health >= 90:
        status = "ACTIVE"

    elif health >= 70:
        status = "WARNING"

    elif health >= 40:
        status = "CRITICAL"

    else:
        status = "FAILED"

    return (
        battery,
        fuel,
        radiation,
        signal,
        health,
        status
    )


def generate_status():

    db = SessionLocal()

    try:

        satellites = db.query(Satellite).all()

        print(f"\nFound {len(satellites)} satellites\n")

        created = 0

        for satellite in satellites:

            existing = (
                db.query(SatelliteStatus)
                .filter(
                    SatelliteStatus.satellite_id == satellite.id
                )
                .first()
            )

            if existing:
                continue

            age = calculate_age(satellite.launch_date)

            (
                battery,
                fuel,
                radiation,
                signal,
                health,
                status
            ) = generate_values(age)

            status_record = SatelliteStatus(

                satellite_id=satellite.id,

                battery=round(battery, 2),

                fuel=round(fuel, 2),

                radiation=round(radiation, 2),

                signal_strength=round(signal, 2),

                health_score=round(health, 2),

                status=status

            )

            db.add(status_record)

            created += 1

            if created % 500 == 0:

                db.commit()

                print(f"Created {created} status records...")

        db.commit()

        print("\n==============================")
        print("STATUS GENERATION COMPLETE")
        print("==============================")
        print(f"Created : {created}")

    finally:

        db.close()


if __name__ == "__main__":
    generate_status()