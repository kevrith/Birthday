# 🌌 Galaxy Birthday App

A beautiful galaxy-themed birthday countdown and celebration application built with React.

## Features

- 🔐 User authentication (Login/Signup)
- 🎂 Birthday countdown timer
- 🎉 Special birthday celebration on user's birthday
- 📅 Automatic age calculation
- ⭐ Stunning galaxy animations and effects
- 💾 Persistent user data storage

## Project Structure

```
galaxy-birthday-app/
├── src/
│   ├── components/
│   │   ├── StarBackground.jsx
│   │   ├── FloatingParticles.jsx
│   │   ├── BirthdayCelebration.jsx
│   │   └── CountdownDisplay.jsx
│   ├── pages/
│   │   ├── LoginPage.jsx
│   │   ├── SignupPage.jsx
│   │   └── DashboardPage.jsx
│   ├── utils/
│   │   ├── dateCalculations.js
│   │   └── storageHelpers.js
│   ├── styles/
│   │   └── animations.css
│   ├── App.jsx
│   └── index.jsx
├── public/
│   └── index.html
├── package.json
└── README.md
```

## Installation

```bash
npm install
```

## Run the App

```bash
npm start
```

## Technologies Used

- React 18
- Lucide React (icons)
- Tailwind CSS
- Web Storage API

## How It Works

1. **Sign Up**: Users register with their name, email, password, and birthdate
2. **Login**: Returning users can log in with their credentials
3. **Dashboard**: Shows countdown to next birthday or birthday celebration if it's today
4. **Age Display**: Automatically calculates and displays the user's current age on their birthday

## Components

- **StarBackground**: Animated starfield with 100+ twinkling stars
- **FloatingParticles**: Sparkle effects floating across the screen
- **BirthdayCelebration**: Special birthday wish screen with user's age
- **CountdownDisplay**: Shows days remaining until next birthday

## Pages

- **LoginPage**: User authentication interface
- **SignupPage**: New user registration with birthdate input
- **DashboardPage**: Main dashboard showing countdown or celebration

## License

MIT