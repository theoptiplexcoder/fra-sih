

import requests

# response = requests.get("https://raw.githubusercontent.com/datameet/indian_village_boundaries/master/or/or1.geojson")

# print(response.text.json())

# print(response.status_code )
# print(type(response.text))
# # print(response.text.json())
# extracted_data = response.text[0]
# print(type(extracted_data))
# print(response.text)
# print(extracted_data)
# import geopandas as gpd

# def get_village_polygon(file_path, village_name, taluk_name, district_name, state_name):
#     gdf = gpd.read_file(file_path)

#     filtered = gdf[
#         (gdf["NAME"].str.lower() == village_name.lower()) &
#         (gdf["SUB_DIST"].str.lower() == taluk_name.lower()) &
#         (gdf["DISTRICT"].str.lower() == district_name.lower()) &
#         (gdf["STATE"].str.lower() == state_name.lower())
#     ]

#     if not filtered.empty:
#         return filtered.iloc[0]["geometry"].__geo_interface__  # full GeoJSON geometry
#     else:
#         return {"error": "No match found"}

# # ---- Test case ----
# file_path = "odisha.geojson"
# village = "Dimiripatana"
# taluk = "Nayagarh"
# district = "Nayagarh"
# state = "Odisha"

# polygon_data = get_village_polygon(file_path, village, taluk, district, state)
# print(polygon_data)


import geopandas as gpd