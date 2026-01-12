import { useState } from "react";

const SearchForm = ({ onSearch }) => {
  const [mood, setMood] = useState("chill");
  const [userType, setUserType] = useState("student");

  const handleSubmit = () => {
    console.log("Find Places clicked");

    onSearch({
      mood,
      userType,
      lat: 28.6139,   // Delhi default
      lng: 77.2090,
      page: 1,
      limit: 5,
    });
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <label>Mood: </label>
      <select value={mood} onChange={(e) => setMood(e.target.value)}>
        <option value="chill">Chill</option>
        <option value="food">Food</option>
        <option value="travel">Travel</option>
      </select>

      <br /><br />

      <label>User Type: </label>
      <select value={userType} onChange={(e) => setUserType(e.target.value)}>
        <option value="student">Student</option>
        <option value="professional">Professional</option>
        <option value="traveller">Traveller</option>
      </select>

      <br /><br />

      <button onClick={handleSubmit}>Find Places</button>
    </div>
  );
};

export default SearchForm;
