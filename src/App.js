import { useState } from "react";
export default function App() {
  const API_KEY = process.env.REACT_APP_API_KEY;
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  function showError() {
    if (city.length === 0) setError("City Name cannot be empty..");
    else setError("City Not Found..");

    setTimeout(() => {
      setError("");
    }, 1000);
  }
  async function searchQuery(city) {
    setWeather(null);
    if (city.trim() === "") {
      showError();
      return;
    }
    const resp1 = await fetch(
      `http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`,
    );
    console.log(resp1);
    const cord = await resp1.json();
    if (cord.length === 0) {
      showError();
      return;
    }
    console.log(cord);
    const lat = cord[0]["lat"];
    const lon = cord[0]["lon"];
    const resp2 = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`,
    );
    const data = await resp2.json();
    setWeather(data);
  }
  return (
    <div>
      <div className="box">
        <h1>WeatherInfo</h1>

        <div className="search">
          <div className="add1">
            <input
              className="search-box"
              type="text"
              placeholder="Enter city.."
              value={city}
              onChange={(e) => setCity(e.target.value)}
            ></input>
            {error && <p className="error">{error}</p>}
          </div>
          <button
            className="btn"
            onClick={() => {
              searchQuery(city);
            }}
          >
            Search
          </button>
        </div>
        <div className="info">
          <div>
            <h3 className="subh">Country:</h3>
            <span className="text">{weather && `${weather.sys.country}`}</span>
          </div>
          <div>
            <h3 className="subh">Temperature:</h3>
            <span className="text">
              {weather && `${weather["main"]["temp"]} °C`}
            </span>
          </div>
          <div>
            <h3 className="subh">Weather:</h3>
            <span className="text">
              {weather &&
                `${weather.weather[0].main} (${weather.weather[0].description})`}
            </span>
          </div>
          <div>
            <h3 className="subh">Humidity:</h3>
            <span className="text">
              {weather && `${weather.main.humidity} %`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
