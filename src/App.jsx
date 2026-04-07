import { useState, useEffect } from 'react'
import './App.css'

const API_KEY = 'e37a6c4c2c73ba76642682691f44a78e'; // Replace with your OpenWeatherMap API key

function App() {
  const [city, setCity] = useState(''); // Default city
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&lang=utf-8&units=metric`);
      if (!response.ok) {
        throw new Error('City not found');
      }
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, []); // Fetch on mount

  const handleSearch = () => {
    if (city.trim()) {
      fetchWeather(city);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Weather App</h1>
      <div>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <button onClick={handleSearch} style={{ padding: '8px 16px' }}>Search</button>
      </div>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {data && (
        <div style={{ marginTop: '20px' }}>
          <h2>{data.name}</h2>
          <p>Temperature: {data.main.temp}°C</p>
          <p>Humidity: {data.main.humidity}%</p>
          <p>Weather: {data.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default App
