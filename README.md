# 🚧 Pothole Detection & Road Safety

A web-based road safety application that allows users to report potholes with their location and description. The reported potholes can be displayed on an interactive map to help identify damaged roads and improve road safety.

## 🎯 Problem

Potholes can cause accidents, vehicle damage, and traffic problems. Many road damages are not reported quickly, making it difficult for authorities to identify and repair them.

## 💡 Our Solution

Our project provides a simple platform where users can:

- 📍 Detect their current location
- 🗺️ View pothole locations on an interactive map
- 🚧 Report potholes
- 🎤 Describe potholes using voice input
- 📷 Upload a pothole image
- 📢 Submit road-damage reports
- 🛡️ View road safety tips

## ✨ Features

### 📍 Location Detection
Uses the browser's GPS/geolocation feature to detect the user's current latitude and longitude.

### 🗺️ Interactive Map
Uses Leaflet and OpenStreetMap to display the user's location and reported potholes.

### 🎤 Voice Reporting
Users can describe a pothole using voice recognition. The speech is converted into text automatically.

### 🚧 Pothole Reporting
Users can provide:
- Road name
- Pothole description
- Location
- Pothole image

### 📢 Report Status
After submitting a report, the application displays the report status.

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js
- CORS

### Maps
- Leaflet.js
- OpenStreetMap

### Browser APIs
- Geolocation API
- Web Speech API

## 📂 Project Structure

```text
pothole-project/
│
├── index.html
├── style.css
├── script.js
├── server.js
├── package.json
└── package-lock.json
