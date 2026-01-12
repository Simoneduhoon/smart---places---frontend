import PlaceCard from "./PlaceCard";

const PlaceList = ({ places }) => {
  console.log("Places received in PlaceList:", places);

  if (!places || places.length === 0) {
    return <p>No places found</p>;
  }

  return (
    <div>
      {places.map((place, index) => (
        <PlaceCard key={index} place={place} />
      ))}
    </div>
  );
};

export default PlaceList;
