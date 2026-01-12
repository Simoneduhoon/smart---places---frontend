import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000", // backend port
});

export const fetchPlaces = (payload) => {
  return API.post("/api/places/nearby", payload);
};
