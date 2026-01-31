import React, { createContext, useState, useContext, useEffect } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [waterData, setWaterData] = useState({
    dailyGoal: 2000,
    currentIntake: 0,
    weeklyData: [],
    streak: 0,
    lastDrinkDate: null
  });

  // Load user and data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('hydrationUser');
    const savedData = localStorage.getItem('hydrationData');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setWaterData(parsed);
    } else {
      // Initialize with default weekly data
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      const weeklyData = days.map(day => ({
        day,
        intake: 0
      }));
      setWaterData(prev => ({ ...prev, weeklyData }));
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('hydrationUser', JSON.stringify(user));
      localStorage.setItem('hydrationData', JSON.stringify(waterData));
    }
  }, [user, waterData]);

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      const userData = { email: foundUser.email, name: foundUser.name };
      setUser(userData);
      
      // Load user-specific data
      const userDataKey = `hydrationData_${email}`;
      const savedUserData = localStorage.getItem(userDataKey);
      
      if (savedUserData) {
        setWaterData(JSON.parse(savedUserData));
      } else {
        // Initialize fresh data for new login
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const weeklyData = days.map(day => ({
          day,
          intake: 0
        }));
        setWaterData({
          dailyGoal: 2000,
          currentIntake: 0,
          weeklyData,
          streak: 0,
          lastDrinkDate: null
        });
      }
      
      return true;
    }
    return false;
  };

  const signup = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
      return false;
    }
    
    // Add new user
    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    
    return true;
  };

  const logout = () => {
    if (user) {
      // Save current data before logout
      const userDataKey = `hydrationData_${user.email}`;
      localStorage.setItem(userDataKey, JSON.stringify(waterData));
    }
    
    localStorage.removeItem('hydrationUser');
    localStorage.removeItem('hydrationData');
    setUser(null);
    setWaterData({
      dailyGoal: 2000,
      currentIntake: 0,
      weeklyData: [],
      streak: 0,
      lastDrinkDate: null
    });
  };

  const addWater = (amount) => {
    setWaterData(prev => {
      const newIntake = prev.currentIntake + amount;
      const today = new Date().toDateString();
      
      // Update today's data in weekly chart
      const dayIndex = new Date().getDay();
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const currentDay = days[dayIndex];
      
      const updatedWeekly = prev.weeklyData.map(item => 
        item.day === currentDay 
          ? { ...item, intake: newIntake }
          : item
      );
      
      // Update streak
      let newStreak = prev.streak;
      if (prev.lastDrinkDate !== today && newIntake >= prev.dailyGoal) {
        newStreak = prev.streak + 1;
      } else if (prev.lastDrinkDate === today) {
        newStreak = prev.streak;
      }
      
      return {
        ...prev,
        currentIntake: newIntake,
        weeklyData: updatedWeekly,
        streak: newStreak,
        lastDrinkDate: today
      };
    });
  };

  const resetDaily = () => {
    setWaterData(prev => ({
      ...prev,
      currentIntake: 0
    }));
  };

  const updateGoal = (newGoal) => {
    setWaterData(prev => ({
      ...prev,
      dailyGoal: newGoal
    }));
  };

  const value = {
    user,
    waterData,
    login,
    signup,
    logout,
    addWater,
    resetDaily,
    updateGoal
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};
