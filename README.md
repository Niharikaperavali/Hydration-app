# Hydration Tracker App

A beautiful and functional water intake tracking application built with React.

## Features

- 🔐 User authentication (Login & Signup)
- 💧 Track daily water intake
- 🎯 Set custom daily goals
- 📊 Visual charts and statistics
- 🔥 Daily streak tracking
- 📅 Weekly intake overview
- 👤 User profile management
- 💾 LocalStorage data persistence

## Installation

1. Extract the zip file
2. Navigate to the project directory:
```bash
cd hydration-app
```

3. Install dependencies:
```bash
npm install
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

## Usage

### First Time Setup

1. **Sign Up**: Create a new account with your name, email, and password
2. **Login**: Use your credentials to log in
3. **Set Your Goal**: Go to Profile page to customize your daily water intake goal
4. **Start Tracking**: Add water intake from the Dashboard

### Dashboard Features

- **Water Intake Card**: Visual bottle showing your progress
- **Streak Card**: See how many consecutive days you've met your goal
- **Remaining Card**: Track how much water you still need to drink
- **Weekly Chart**: View your intake patterns over the week
- **Daily Goal Pie Chart**: Visual representation of goal completion
- **Quick Add Buttons**: Quickly add 250ml, 500ml, 750ml, or 1000ml
- **Custom Amount**: Enter any custom amount

### Profile Features

- View user information
- Update daily water goal (500-10000 ml)
- Quick preset goals (1500, 2000, 2500, 3000 ml)
- View statistics
- Reset daily intake
- Logout

## Project Structure

```
hydration-app/
├── src/
│   ├── App.jsx              # Main app component with routing
│   ├── main.jsx             # Entry point
│   ├── index.css            # Global styles
│   ├── context/
│   │   └── UserContext.jsx  # User state management
│   ├── pages/
│   │   ├── Login.jsx        # Login & Signup page
│   │   ├── Dashboard.jsx    # Main dashboard
│   │   └── Profile.jsx      # User profile & settings
│   └── components/
│       ├── Navbar.jsx       # Navigation bar
│       ├── WaterBottle.jsx  # Animated water bottle
│       ├── PieChartComp.jsx # Pie chart for daily goal
│       └── WeeklyChart.jsx  # Bar chart for weekly data
├── package.json
├── vite.config.js
└── index.html
```

## Technologies Used

- **React 18** - UI library
- **React Router DOM** - Routing
- **Recharts** - Data visualization
- **Vite** - Build tool
- **LocalStorage** - Data persistence

## Data Persistence

All user data is stored in the browser's LocalStorage:
- User credentials
- Daily water intake
- Weekly statistics
- Streak information
- Custom goals

## Tips

1. **Stay Consistent**: Try to track your water intake throughout the day
2. **Set Realistic Goals**: Start with 2000ml and adjust based on your needs
3. **Build Streaks**: Meeting your daily goal builds your streak count
4. **Check Weekly Trends**: Use the weekly chart to identify patterns

## Customization

You can easily customize:
- Default daily goal in `UserContext.jsx`
- Color schemes in component styles
- Quick add button amounts in `Dashboard.jsx`
- Chart configurations in chart components

## Browser Compatibility

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Support

For issues or questions, please check the code comments or modify as needed.

---

**Stay Hydrated. Stay Healthy! 💙**
