# 🌤️ WeatherInfo

A simple and responsive weather application built with **React** that allows users to search for any city and instantly view its current weather conditions using the **OpenWeatherMap API**.

---

## 📸 Preview

![WeatherInfo Preview](assets/preview.png)

---

## ✨ Features

* 🔍 Search weather by city name
* 🌡️ Display current temperature in Celsius
* 🌍 Show country information
* ☁️ Display weather condition and description
* 💧 Show humidity level
* ❌ Error message for:

  * Empty city name
  * Invalid city name
* ⚡ Fast and responsive user interface

---

## 🛠️ Tech Stack

* React
* JavaScript (ES6+)
* HTML5
* CSS3
* OpenWeatherMap API
* Fetch API

---

## 📂 Project Structure

```
WeatherInfo/
│
├── public/
│   ├── index.html
│
├── assets/
│
├── src/
│   ├── App.js
│   ├── index.js
│   ├── index.css
│   
│
├── package.json
├── README.md
├──.gitignore
└── node_modules
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/krishnaBansal-the-dev/WeatherInfo.git
```

### 2. Navigate to the project

```bash
cd WeatherInfo
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The application will now be available at:

```
http://localhost:5173
```

(If you're using Create React App, run `npm start` instead.)

---

## 🔑 API Used

This project uses the **OpenWeatherMap API**.

### Geocoding API

Used to convert a city name into latitude and longitude.

```
http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}
```

### Current Weather API

Used to fetch live weather information.

```
https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API_KEY}&units=metric,

```

---

## 📊 Information Displayed

After searching for a city, the application displays:

* Country
* Temperature (°C)
* Weather
* Weather Description
* Humidity

---

## ⚠️ Error Handling

The application gracefully handles common user errors such as:

* Empty input
* Invalid city names
* No matching results returned from the API

## 📜 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Krishna Bansal(B.Tech 2nd Year CSE student at MNNIT ALLAHABAD)**

If you found this project useful, consider giving it a ⭐ on GitHub!
