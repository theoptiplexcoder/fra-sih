from sqlalchemy import Column, String, Enum, Integer
from sqlalchemy.dialects.postgresql import UUID
from geoalchemy2 import Geometry
import uuid

from database import Base
from sqlalchemy.ext.declarative import declarative_base
import enum

class Beneficiary(Base):
    __tablename__ = "fra_beneficiaries"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String)
    plot_id = Column(String)
    area_allocated = Column(String)
    contact = Column(String)
    village = Column(String)
    taluk = Column(String)
    district = Column(String)
    state = Column(String)
    geom = Column(Geometry(geometry_type="POLYGON", srid=4326))

class RoleEnum(str, enum.Enum):
    fraOfficer = "FRA Officer"
    districtOfficer = "District Officer"
    stateOfficer = "State Officer"

class ForestOfficer(Base):
    __tablename__ = "forest_officer"
    id = Column(UUID(as_uuid=True), primary_key = True, default = uuid.uuid4)
    full_name = Column(String, nullable=False)
    email = Column(String, nullable = False)
    mobile = Column(Integer, nullable = False)
    role = Column(Enum(RoleEnum), nullable=False)
    district = Column(String, nullable = False)
    password = Column(String, nullable = False)
