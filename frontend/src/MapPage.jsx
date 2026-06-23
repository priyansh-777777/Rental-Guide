import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useState, useEffect } from "react";

function MapPage({ location }) {
  const [selectedShop, setSelectedShop] = useState(null);
  const [rentalShops, setRentalShops] = useState([]);
  const [search, setSearch] = useState("");
  useEffect(() => {
    fetchRentalShops();
  }, []);

  async function fetchRentalShops() {
    const query = `
    [out:json];
    (
      node["amenity"="car_rental"](around:5000,${location.lat},${location.lon});
      way["amenity"="car_rental"](around:5000,${location.lat},${location.lon});
    );
    out center;
    `;

    const response = await fetch(
      "https://overpass-api.de/api/interpreter",
      {
        method: "POST",
        body: query,
      }
    );

    const data = await response.json();

    console.log(data.elements);

    setRentalShops(data.elements);
  }
  const filteredShops = rentalShops.filter((shop) =>
  (shop.tags?.name || "")
    .toLowerCase()
    .includes(search.toLowerCase())
);

  return (
    <div>
      <input
  type="text"
  placeholder="Search rentals..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="search-box"
/>
      <MapContainer
        center={[location.lat, location.lon]}
        zoom={13}
        style={{
          height: "100vh",
          width: "100%",
        }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* User Location */}
        <Marker position={[location.lat, location.lon]}>
          <Popup>
            <h3>Your Location</h3>
          </Popup>
        </Marker>

        {/* Rental Shops */}
        {filteredShops.map((shop, index) => (
          <Marker
            key={index}
            position={[
              shop.lat || shop.center?.lat,
              shop.lon || shop.center?.lon,
            ]}
            eventHandlers={{
              click: () => {
                setSelectedShop(shop);
              },
            }}
          />
        ))}
      </MapContainer>

      {selectedShop && (
        <div className="shop-details">
          <h2>
            {selectedShop.tags?.name || "Rental Shop"}
          </h2>

          <p>
            Address:{" "}
            {selectedShop.tags?.["addr:street"] ||
              selectedShop.tags?.address ||
              "Not Available"}
          </p>

          <p>
            City:{" "}
            {selectedShop.tags?.["addr:city"] ||
              "Not Available"}
          </p>

          <button
            onClick={() =>
              window.open(
                `https://www.google.com/maps/dir/${location.lat},${location.lon}/${selectedShop.lat || selectedShop.center?.lat},${selectedShop.lon || selectedShop.center?.lon}`,
                "_blank"
              )
            }
          >
            Get Directions
          </button>

          <button
            onClick={() => setSelectedShop(null)}
            style={{
              marginTop: "10px",
              width: "100%",
            }}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}

export default MapPage;