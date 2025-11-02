import re
import geopandas as gpd
from shapely.geometry import Polygon, Point, MultiPolygon
from shapely.ops import unary_union, voronoi_diagram, clip_by_rect
import numpy as np
import random


def parse_text_to_records(text):
    records = []
    lines = text.splitlines()
    for line in lines:
        if "FRA-" in line:
            name_match = re.match(r"([A-Za-z\s]+)\s*\|?\s*FRA-", line)
            plot_match = re.search(r"(FRA-\d+)", line)
            area_match = re.search(r"(\d+\.\d+ acres?)", line)
            contact_match = re.search(r"\b(9\d{9})\b", line)
            parts = line.split()
            tail = parts[-4:] if len(parts) >= 4 else ["", "", "", ""]
            if name_match and plot_match and area_match and contact_match:
                record = {
                    "name": name_match.group(1).strip(),
                    "plot_id": plot_match.group(1),
                    "area_allocated": area_match.group(1),
                    "contact": contact_match.group(1),
                    "village": tail[0],
                    "taluk": tail[1],
                    "district": tail[2],
                    "state": tail[3]
                }
                records.append(record)
    return records


def get_village_polygon(village_name, taluk_name, district_name, state_name):
    villages_gdf = gpd.read_file("odisha.geojson")
    filtered = villages_gdf[
        (villages_gdf["NAME"].str.lower() == village_name.lower()) &
        (villages_gdf["SUB_DIST"].str.lower() == taluk_name.lower()) &
        (villages_gdf["DISTRICT"].str.lower() == district_name.lower()) &
        (villages_gdf["STATE"].str.lower() == state_name.lower())
    ]
    if not filtered.empty:
        return filtered.iloc[0]["geometry"]
    return None

print(get_village_polygon("Dimiripatana", "Nayagarh", "Nayagarh", "Odisha"))

# {"SUB_DIST":"Nayagarh","DISTRICT":"Nayagarh","STATE":"Odisha","NAME":"Dimiripatana"
def subdivide_village_polygon(village_polygon: Polygon, beneficiaries: list):
    """
    Subdivide a village polygon into Voronoi-based subplots for each beneficiary.
    Each subplot will be clipped to the village boundary.
    """

    # Step 1: Convert 'acres' → 'sqm'
    for b in beneficiaries:
        area_str = b["area_allocated"].lower().replace("acres", "").strip()
        b["area_sqm"] = float(area_str) * 4046.8564224

    # Step 2: Generate random seed points inside the village
    minx, miny, maxx, maxy = village_polygon.bounds
    seeds = []
    while len(seeds) < len(beneficiaries):
        p = Point(random.uniform(minx, maxx), random.uniform(miny, maxy))
        if village_polygon.contains(p):
            seeds.append(p)

    # Step 3: Create Voronoi diagram
    coords = np.array([[p.x, p.y] for p in seeds])
    points_gdf = gpd.GeoSeries([Point(x, y) for x, y in coords])
    vor = voronoi_diagram(unary_union(points_gdf), envelope=village_polygon)

    # Step 4: Clip Voronoi cells by village boundary
    subplots = []
    for poly in vor.geoms:
        clipped = poly.intersection(village_polygon)
        if isinstance(clipped, (Polygon, MultiPolygon)) and not clipped.is_empty:
            subplots.append(clipped)

    # Step 5: Adjust number of plots to match beneficiaries
    if len(subplots) > len(beneficiaries):
        subplots = subplots[:len(beneficiaries)]
    elif len(subplots) < len(beneficiaries):
        raise ValueError("Not enough polygons generated for all beneficiaries")

    return subplots
