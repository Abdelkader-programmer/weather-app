# 🌦️ React Weather App

A modern **Weather Application** built with **React** that displays real-time weather data based on **geographic coordinates (Latitude & Longitude)** instead of search input.

The project focuses on clean architecture, performance, and internationalization.

---

## 🚀 Features

* 🌍 Get real-time weather data using **Latitude & Longitude**
* 🌡️ Display temperature, weather condition, humidity, and wind
* 🌐 Multi-language support (Arabic / English) using **i18n**
* ⏰ Date & time formatting using **Moment.js**
* ⚡ Fast API requests with **Axios**
* 📱 Responsive UI (Mobile / Tablet / Desktop)

> ❗ Note: This project does **not include a search feature**, because the Weather API works directly with coordinates.

---

## 🛠️ Technologies Used

* **React**
* **Weather API** (Coordinates-based)
* **Axios** – HTTP requests
* **i18next** – Internationalization & translations
* **Moment.js** – Date & time handling

---

## 📦 Installation & Setup

1. Clone the repository:

```bash
git clone https://github.com/Abdelkader-programmer/weatherApp.git
```

2. Navigate to the project folder:

```bash
cd react-weather-app
```

3. Install dependencies:

```bash
npm install
```

4. Create an `.env` file in the root directory:

```env
VITE_WEATHER_API
```

5. Run the project:

```bash
npm run dev
```

---

## 🌍 Weather API Usage

The API request is based on **Latitude & Longitude**:

```js
axios.get(`https://api.weatherapi.com/v1/current.json`, {
  params: {
    key: API_KEY,
    q: `${lat},${lon}`
  }
});
```

This approach allows accurate weather data without requiring user search input.

---

## 🌐 Internationalization (i18n)

The project supports multiple languages using **react-i18next**:

* English 🇬🇧
* Arabic 🇪🇬 (RTL supported)

Language switching is handled globally and updates all components instantly.

---

## ⏰ Date & Time Handling

**Moment.js** is used to format dates and times based on the selected language:

```js
moment(date).format("LLLL");
```

---

## 📁 Project Structure

```
src/
│── components/
│── pages/
│── context/
│── services/
│── i18n/
│── App.jsx
│── main.jsx
```

---

## 📌 Future Improvements

* Save last location in LocalStorage
* Add hourly & weekly forecast
* Improve UI animations

---

## 👨‍💻 Author

**Abdelkader Mahmoud**
Front-End Developer (React)
---

⭐ If you like this project, don’t forget to give it a star!
