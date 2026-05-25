import Places from "./Places.jsx";
import { useState, useEffect } from "react";

export default function AvailablePlaces({ onSelectPlace }) {
  const [availablePlaces, setAvailablePlaces] = useState([]);

  // Simulate fetching data from the server using 'fetch'
  // useEffect(() => {
  //   fetch("http://localhost:3000/places")
  //     .then((response) => {
  //       return response.json();
  //     })
  //     .then((resData) => {
  //       console.log("Available places:", resData);
  //       setAvailablePlaces(resData.places);
  //     });
  // }, []);

  // Use this code for more cleaner code
  useEffect(() => {
    async function fetchPlaces() {
      const response = await fetch('http://localhost:3000/places');
      const resData = await response.json();
      setAvailablePlaces(resData.places);
    }

    fetchPlaces();
  }, []);

  return (
    <Places
      title="Available Places"
      places={availablePlaces}
      isLoading={true}
      loadingText="Loading.."
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
    />
  );
}
