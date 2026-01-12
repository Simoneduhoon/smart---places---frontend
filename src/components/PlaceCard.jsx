const PlaceCard = ({ place }) => {
  return (
    <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
      <h3>{place.name}</h3>
      <p>Category: {place.category}</p>
      <p>Rating: ⭐ {place.rating}</p>
      <p>Distance: {place.distance} km</p>
      <p>Price Level: {place.price}</p>
    </div>
  );
};

export default PlaceCard;
