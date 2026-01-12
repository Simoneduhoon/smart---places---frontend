import { useState } from "react";
import SearchForm from "./components/SearchForm";
import PlaceList from "./components/PlaceList";
import { fetchPlaces } from "./services/api";

function App() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (data) => {
    try {
      setLoading(true);

      const response = await fetchPlaces(data);

      console.log("FULL RESPONSE:", response);
      console.log("PLACES:", response.data.places);

      setPlaces(response.data.places || []);
    } catch (error) {
      console.error("Error fetching places:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Smart Nearby Places Recommender</h1>

      <SearchForm onSearch={handleSearch} />

      {loading && <p>Loading places...</p>}

      <PlaceList places={places} />
    </div>
  );
}

export default App;
