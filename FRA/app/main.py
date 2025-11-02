from fastapi import FastAPI, File, UploadFile, Depends, Form, HTTPException
from fastapi.responses import RedirectResponse
from pdf2image import convert_from_bytes
import pytesseract
import shutil
import os
from geoalchemy2.shape import to_shape
from models import RoleEnum
import json
from starlette.responses import JSONResponse
from database import get_db  # your session dependency
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware
from shapely.geometry import mapping
from shapely import wkt  # NEW: to convert shapely geometry to WKT
from pydantic import BaseModel, EmailStr
from models import ForestOfficer

import utils, database, models

database.Base.metadata.create_all(bind=database.engine)

app = FastAPI()
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


# allowing CORS for all origins (for testing purposes)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allows requests from any domain
    allow_credentials=True,
    allow_methods=["*"],  # allows all HTTP methods (GET, POST, etc.)
    allow_headers=["*"],  # allows all headers
)


@app.get("/get_data")
def get_beneficiaries(db: Session = Depends(database.get_db)):
    beneficiaries = db.query(models.Beneficiary).all()
    features = []

    for b in beneficiaries:
        geom = to_shape(b.geom)  # convert WKBElement to Shapely
        geojson_feature = {
            "type": "Feature",
            "geometry": json.loads(json.dumps(geom.__geo_interface__)),  # convert to GeoJSON
            "properties": {
                "name": b.name,
                "plot_id": b.plot_id,
                "area_allocated": b.area_allocated,
                "contact": b.contact,
                "village": b.village,
                "taluk": b.taluk,
                "district": b.district,
                "state": b.state,
            },
        }
        features.append(geojson_feature)

    return {"type": "FeatureCollection", "features": features}


@app.post("/upload-parse/")
async def upload_and_parse(
    village_name: str = Form(...),
    taluk_name: str = Form(...),
    district_name: str = Form(...),
    state_name: str = Form(...),
    file: UploadFile = File(...),
    db: Session = Depends(database.get_db)
):
    try:
        # Step 1: Save uploaded file
        file_path = os.path.join(UPLOAD_DIR, file.filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # Step 2: OCR extraction
        pages = convert_from_bytes(open(file_path, "rb").read())
        extracted_text = "".join([pytesseract.image_to_string(page) for page in pages])
        os.remove(file_path)
        print("SuccessFully extracted the text using Pytesseract")
        print("\n-------------------\n")
        # Step 3: Parse structured data (each record = beneficiary)
        structured_data = utils.parse_text_to_records(extracted_text)
        if not structured_data:
            return JSONResponse({"error": "No records extracted"}, status_code=400)

        # Step 4: Get village polygon
        village_geom = utils.get_village_polygon(village_name, taluk_name, district_name, state_name)
        if village_geom is None:
            return JSONResponse({"error": "Village polygon not found"}, status_code=404)

        # Step 5: Generate subplots for beneficiaries
        subplots = utils.subdivide_village_polygon(village_geom, structured_data)

        # Step 6: Store in database with WKT geometry
        for i, record in enumerate(structured_data):
            shapely_geom = subplots[i]
            wkt_geom = shapely_geom.wkt  # Convert Shapely → WKT string

            db_record = models.Beneficiary(
                name=record.get("name"),
                plot_id=record.get("plot_id"),
                area_allocated=record.get("area_allocated"),
                contact=record.get("contact"),
                village=village_name,
                taluk=taluk_name,
                district=district_name,
                state=state_name,
                geom=f"SRID=4326;{wkt_geom}"  # GeoAlchemy2 compatible format
            )
            db.add(db_record)

        db.commit()

        return {
            "records_extracted": len(structured_data),
            "data": structured_data,
            "message": "✅ All beneficiary records with polygon boundaries saved successfully!"
        }

    except Exception as e:
        return JSONResponse({"error": str(e)}, status_code=500)

@app.get("/sample_data")
def get_sample_data():
    sample = {
        "village_name": "Dimiripatana",
        "taluk_name": "Nayagarh",
        "district_name": "Nayagarh",
        "state_name": "Odisha",
        "file_info": "Upload a PDF file containing beneficiary details."
    }
    return sample


class UserCreate(BaseModel):
    full_name: str
    email: EmailStr
    mobile: int
    role: RoleEnum
    district: str
    password: str


@app.post("/createUser")
def createUser(user:UserCreate, db:Session = Depends(get_db)):
    existing_user = db.query(ForestOfficer).filter(ForestOfficer.email == user.email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    new_user = ForestOfficer(full_name=user.full_name, email = user.email,  mobile = user.mobile, password = user.password, district = user.district, role = user.role)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return RedirectResponse(url=f"/dashboard/", status_code=303)


