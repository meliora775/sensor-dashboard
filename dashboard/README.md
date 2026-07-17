# Sensor Monitoring Dashboard

A real-time sensor monitoring dashboard that displays temperature, pressure, and flow rate data with live charts and alerts. Built with React and Node.js

## 🚀 Live Demo

[sensor-dashboard-o2ns.vercel.app](https://sensor-dashboard-o2ns.vercel.app)

## 📋 Features

- **Real-time sensor data** - Updates every 3 seconds
- **Interactive charts** - Visualize temperature and pressure trends
- **Alert system** - Warning and critical alerts for sensor thresholds
- **Responsive design** - Works on desktop and mobile
- **REST API** - Backend serves data via Express

## 🛠️ Tech Stack

### Frontend
- React 19
- Recharts (for data visualization)
- CSS3 (custom styling)

### Backend
- Node.js
- Express
- REST API architecture

## 📊 Sensor Thresholds

| Sensor | Normal | Warning | Critical |
|--------|--------|---------|----------|
| Temperature | < 75°C | 75-85°C | > 85°C |
| Pressure | < 100 kPa | 100-115 kPa | > 115 kPa |
| Flow Rate | < 32 L/s | 32-36 L/s | > 36 L/s |

## 🏃♂️ Run Locally

### Prerequisites
- Node.js (v18 or higher)
- npm

### Backend Setup
```bash
cd backend
npm install
npm start

Backend runs on http://localhost:5000

Frontend Setup

npm install
npm start

Frontend runs on http://localhost:3000




Project Structure

sensor-dashboard/
├── backend/
│   ├── server.js
│   └── package.json
├── src/
│   ├── components/
│   │   ├── MetricCard.js
│   │   ├── ChartPanel.js
│   │   ├── Navbar.js
│   │   └── Sidebar.js
│   ├── App.js
│   ├── App.css
│   └── index.js
└── package.json


Future Improvements
•   **Sidebar** - Work on sidebar entering into dashboard content on small screens 
•	WebSocket integration for true real-time data
•	Database storage for historical trends
•	User authentication
•	Dark/light theme toggle


Author

Ogunkoya Oluwatomisin Elohor
meliora775 @ github


License 

MIT

