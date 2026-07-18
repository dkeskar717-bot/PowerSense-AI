# 🌞 PowerSense AI

An AI-powered web application that helps homeowners and farmers estimate the most suitable solar power system using electricity bill analysis and intelligent recommendations.

## 🚀 Live Demo

https://power-sense-ai-lilac.vercel.app

---

## 📖 Overview

PowerSense AI simplifies the process of adopting solar energy by providing personalized recommendations based on electricity consumption and agricultural requirements.

The platform uses OCR technology to extract information from electricity bills and leverages AI to recommend an appropriate solar system, estimate installation costs, calculate subsidies, predict monthly savings, and estimate return on investment (ROI).

---

## ✨ Key Features

- 📄 OCR-based electricity bill analysis
- 🤖 AI-powered solar recommendations
- 🏠 Home solar estimation
- 🌾 Agricultural solar recommendations
- 🔐 Secure Firebase Authentication
- ☁️ Firestore cloud database
- 📊 Interactive dashboard with analytics
- 📑 PDF report generation
- 📁 Report history management
- 📱 Responsive user interface

---

## 🛠 Tech Stack

### Frontend

- React.js
- Vite
- Bootstrap 5

### Backend & Cloud

- Firebase Authentication
- Cloud Firestore
- Firebase Storage

### AI & ML

- Google Gemini API
- Tesseract OCR

### Deployment

- Vercel

---

## ⚙️ Project Workflow

```
User
   │
   ▼
Upload Electricity Bill
   │
   ▼
OCR (Tesseract)
   │
   ▼
Extracted Bill Data
   │
   ▼
Gemini AI Analysis
   │
   ▼
Solar Recommendation
   │
   ▼
Firestore Database
   │
   ▼
Dashboard & PDF Report
```

---

## 📂 Project Structure

```
src
 ├── components
 ├── context
 ├── pages
 ├── services
 ├── assets
 ├── firebase.js
 └── App.jsx
```

---

## 💻 Installation

Clone the repository

```bash
git clone https://github.com/dkeskar717-bot/PowerSense-AI.git
```

Navigate into the project

```bash
cd PowerSense-AI
```

Install dependencies

```bash
npm install
```

Create a `.env` file and configure Firebase and Gemini API credentials.

Run the project

```bash
npm run dev
```

---

## 🎯 Future Enhancements

- Solar panel marketplace
- AI chatbot assistant
- Weather-based solar prediction
- Multi-language support
- Advanced analytics dashboard

---

## 👨‍💻 Developer

**Vivek Keskar**

B.Tech Information Technology

Vidya Pratishthan's Kamalnayan Bajaj Institute of Engineering & Technology, Baramati

---

## 📄 License

This project is developed for educational and hackathon purposes.