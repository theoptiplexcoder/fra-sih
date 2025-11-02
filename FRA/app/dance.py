# import geopandas as gpd

# # Step 1: Read the GeoJSON file
# gdf = gpd.read_file("or1.geojson")
import geopandas as gpd
import os
village_polygon = gpd.read_file("odisha.geojson")
print("Current working directory:", os.getcwd())
print(village_polygon)
print(village_polygon.columns)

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