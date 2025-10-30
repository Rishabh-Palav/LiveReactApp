import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [weather, setWeather] = useState([]);

  useEffect(() => {
    fetch('https://livewebapp-lsvf.onrender.com/WeatherForecast')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => setWeather(data))
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1 className="title">🌦 Weather Forecast</h1>

        {weather.length > 0 ? (
          <table className="weather-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Temperature (°C)</th>
                <th>Summary</th>
              </tr>
            </thead>
            <tbody>
              {weather.map((item, index) => (
                <tr key={index}>
                  <td>{item.date}</td>
                  <td>{item.temperatureC}</td>
                  <td>{item.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="loading">Loading weather data...</p>
        )}
      </header>
    </div>
  );
}

export default App;
