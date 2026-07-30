import math
from datetime import datetime

import pandas as pd

from app.database.session import SessionLocal
from app.modules.satellite.models import Satellite


# ==========================================================
# CONFIG
# ==========================================================

EXCEL_FILE = "../datasets/UCS-Satellite-Database 5-1-2023.xlsx"


COLUMN_MAP = {
    "Name of Satellite, Alternate Names": "satellite_name",
    "Current Official Name of Satellite": "official_name",
    "Country/Org of UN Registry": "un_registry_country",
    "Country of Operator/Owner": "country",
    "Operator/Owner": "operator",
    "Users": "users",
    "Purpose": "purpose",
    "Detailed Purpose": "detailed_purpose",
    "Class of Orbit": "orbit_class",
    "Type of Orbit": "orbit_type",
    "Longitude of GEO (degrees)": "longitude_geo",
    "Perigee (km)": "perigee_km",
    "Apogee (km)": "apogee_km",
    "Eccentricity": "eccentricity",
    "Inclination (degrees)": "inclination_deg",
    "Period (minutes)": "orbital_period_min",
    "Launch Mass (kg.)": "launch_mass_kg",
    "Dry Mass (kg.)": "dry_mass_kg",
    "Power (watts)": "power_watts",
    "Date of Launch": "launch_date",
    "Expected Lifetime (yrs.)": "expected_lifetime",
    "Contractor": "contractor",
    "Country of Contractor": "contractor_country",
    "Launch Site": "launch_site",
    "Launch Vehicle": "launch_vehicle",
    "COSPAR Number": "cospar_number",
    "NORAD Number": "norad_number",
    "Comments": "comments",
}

# ==========================================================
# CLEANING FUNCTIONS
# ==========================================================

def clean_string(value):
    if pd.isna(value):
        return None

    value = str(value).strip()

    if value == "":
        return None

    return value


def clean_float(value):
    if pd.isna(value):
        return None

    try:
        return float(value)
    except Exception:
        return None


def clean_int(value):
    if pd.isna(value):
        return None

    try:
        return int(float(value))
    except Exception:
        return None


def clean_date(value):
    if pd.isna(value):
        return None

    if isinstance(value, datetime):
        return value.date()

    try:
        return pd.to_datetime(
            value,
            dayfirst=True
        ).date()

    except Exception:
        return None

# ==========================================================
# IMPORT FUNCTION
# ==========================================================

def import_satellites():

    print("=" * 60)
    print("Reading Excel file...")
    print("=" * 60)

    df = pd.read_excel(EXCEL_FILE)
    df.columns = df.columns.str.strip()

    print(f"Rows Found : {len(df)}")
    print()

    db = SessionLocal()

    imported = 0
    skipped = 0

    try:

        for index, row in df.iterrows():

            # Skip duplicates using NORAD number
            norad = clean_int(row["NORAD Number"])

            if norad:

                existing = (
                    db.query(Satellite)
                    .filter(Satellite.norad_number == norad)
                    .first()
                )

                if existing:
                    skipped += 1
                    continue

            satellite = Satellite(

                satellite_name=clean_string(
                    row["Name of Satellite, Alternate Names"]
                ),

                official_name=clean_string(
                    row["Current Official Name of Satellite"]
                ),

                un_registry_country=clean_string(
                    row["Country/Org of UN Registry"]
                ),

                country=clean_string(
                    row["Country of Operator/Owner"]
                ),

                operator=clean_string(
                    row["Operator/Owner"]
                ),

                users=clean_string(
                    row["Users"]
                ),

                purpose=clean_string(
                    row["Purpose"]
                ),

                detailed_purpose=clean_string(
                    row["Detailed Purpose"]
                ),

                orbit_class=clean_string(
                    row["Class of Orbit"]
                ),

                orbit_type=clean_string(
                    row["Type of Orbit"]
                ),

                longitude_geo=clean_float(
                    row["Longitude of GEO (degrees)"]
                ),

                perigee_km=clean_float(
                    row["Perigee (km)"]
                ),

                apogee_km=clean_float(
                    row["Apogee (km)"]
                ),

                eccentricity=clean_float(
                    row["Eccentricity"]
                ),

                inclination_deg=clean_float(
                    row["Inclination (degrees)"]
                ),

                orbital_period_min=clean_float(
                    row["Period (minutes)"]
                ),

                launch_mass_kg=clean_float(
                    row["Launch Mass (kg.)"]
                ),

                dry_mass_kg=clean_float(
                    row["Dry Mass (kg.)"]
                ),

                power_watts=clean_float(
                    row["Power (watts)"]
                ),

                launch_date=clean_date(
                    row["Date of Launch"]
                ),

                expected_lifetime=clean_float(
                    row["Expected Lifetime (yrs.)"]
                ),

                contractor=clean_string(
                    row["Contractor"]
                ),

                contractor_country=clean_string(
                    row["Country of Contractor"]
                ),

                launch_site=clean_string(
                    row["Launch Site"]
                ),

                launch_vehicle=clean_string(
                    row["Launch Vehicle"]
                ),

                cospar_number=clean_string(
                    row["COSPAR Number"]
                ),

                norad_number=norad,

                comments=clean_string(
                    row["Comments"]
                )

            )

            db.add(satellite)

            imported += 1

            # Commit every 500 rows
            if imported % 500 == 0:
                db.commit()
                print(f"Imported {imported} satellites...")

        db.commit()

        print()
        print("=" * 60)
        print("IMPORT COMPLETE")
        print("=" * 60)
        print(f"Imported : {imported}")
        print(f"Skipped  : {skipped}")

    finally:
        db.close()

if __name__ == "__main__":
    import_satellites()
