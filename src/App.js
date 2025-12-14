import React, { useState, useEffect } from 'react';
import './style.css'; // Import your CSS file

function App() {
  const [weather, setWeather] = useState({
    temp: '',
    name: '',
    country: '',
    time: '',
    condition: ''
  });
  const [location, setLocation] = useState('Mehsana'); // Default location
  const [search, setSearch] = useState('');
  const [error, setError] = useState(''); // For error handling

  // Function to fetch weather data
  const fetchWeather = async (targetLocation) => {
    try {
      const url = `https://api.weatherapi.com/v1/current.json?key=b6a5a2406d414766b2963153252111&q=${targetLocation}&aqi=no`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Location not found');
      const data = await res.json();

      const temp = data.current.temp_c;
      const name = data.location.name;
      const country = data.location.country;
      const time = data.location.localtime;
      const condition = data.current.condition.text;

      setWeather({ temp, name, country, time, condition });
      setError(''); // Clear any previous errors
    } catch (err) {
      setError(err.message);
      setWeather({ temp: '', name: '', country: '', time: '', condition: '' });
    }
  };

  // Fetch weather on initial load and when location changes
  useEffect(() => {
    fetchWeather(location);
  }, [location]);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (search.trim()) {
      setLocation(search.trim());
      setSearch('');
    }
  };

  // Helper function to format time (retained from original JS)
  const formatTime = (locationTime) => {
    if (!locationTime) return '';
    const splitDate = locationTime.split(' ')[0];
    const splitTime = locationTime.split(' ')[1];
    const currentDay = getDayName(new Date(splitDate).getDay());
    return `${splitDate} ${currentDay} ${splitTime}`;
  };

  // Helper function to get day name (retained from original JS)
  const getDayName = (number) => {
    switch (number) {
      case 0: return 'Sunday';
      case 1: return 'Monday';
      case 2: return 'Tuesday';
      case 3: return 'Wednesday';
      case 4: return 'Thursday';
      case 5: return 'Friday';
      case 6: return 'Saturday';
      default: return '';
    }
  };

  return (
    <div className="main_container">
      <nav>
        <div className="input_search">
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search_area"
              placeholder="Search here"
            />
            <button type="submit">Search</button>
          </form>
        </div>
      </nav>
      <div className="container">
        <div className="weather_container">
          {error && <p style={{ color: 'red' }}>{error}</p>} {/* Display errors */}
          <div className="digree">
            <p>{weather.temp}</p>
          </div>
          <div className="time_location">
            <p className="location">{weather.name}</p>
            <p className="country">{weather.country}</p>
            <p className="time">{formatTime(weather.time)}</p>
          </div>
          <div className="condition">
            <p className="name">{weather.condition}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;