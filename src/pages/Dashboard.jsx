import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import Navbar from '../components/Navbar';
import WaterBottle from '../components/WaterBottle';
import PieChartComp from '../components/PieChartComp';
import WeeklyChart from '../components/WeeklyChart';

const Dashboard = () => {
  const { waterData, addWater } = useUser();
  const [customAmount, setCustomAmount] = useState('');

  const quickAmounts = [250, 500, 750, 1000];

  const handleQuickAdd = (amount) => {
    addWater(amount);
  };

  const handleCustomAdd = () => {
    const amount = parseInt(customAmount);
    if (amount && amount > 0) {
      addWater(amount);
      setCustomAmount('');
    }
  };

  const remaining = Math.max(waterData.dailyGoal - waterData.currentIntake, 0);
  const percentage = Math.min((waterData.currentIntake / waterData.dailyGoal) * 100, 100);

  return (
    <div style={styles.page}>
      <Navbar />
      
      <div style={styles.container}>
        <h1 style={styles.title}>Dashboard</h1>

        <div style={styles.grid}>
          {/* Water Intake Card */}
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.cardIcon}>💧</span>
              <span style={styles.cardTitle}>Water Intake</span>
            </div>
            <div style={styles.intakeValue}>
              {waterData.currentIntake} ml <span style={styles.intakeGoal}>/ {waterData.dailyGoal} ml</span>
            </div>
            <WaterBottle current={waterData.currentIntake} goal={waterData.dailyGoal} />
          </div>

          {/* Streak Card */}
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.cardIcon}>🔥</span>
              <span style={styles.cardTitle}>Streak</span>
            </div>
            <div style={styles.streakValue}>{waterData.streak} Days</div>
            <p style={styles.streakText}>Keep it up!</p>
          </div>

          {/* Remaining Card */}
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.cardIcon}>⏳</span>
              <span style={styles.cardTitle}>Remaining</span>
            </div>
            <div style={styles.remainingValue}>{remaining} ml</div>
            <div style={styles.progressBar}>
              <div style={{...styles.progressFill, width: `${percentage}%`}}></div>
            </div>
          </div>

          {/* Weekly Intake Card */}
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.cardIcon}>📅</span>
              <span style={styles.cardTitle}>Weekly Intake</span>
            </div>
            <div style={styles.weeklyGoal}>{waterData.dailyGoal} ml</div>
            <div style={styles.weeklyChart}>
              {waterData.weeklyData.map((day, index) => (
                <div key={index} style={styles.barContainer}>
                  <div style={styles.barWrapper}>
                    <div 
                      style={{
                        ...styles.bar,
                        height: `${(day.intake / waterData.dailyGoal) * 100}%`
                      }}
                    ></div>
                  </div>
                  <span style={styles.dayLabel}>{day.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Daily Goal Card */}
          <div style={styles.cardLarge}>
            <div style={styles.cardHeader}>
              <span style={styles.cardIcon}>🎯</span>
              <span style={styles.cardTitle}>Daily Goal</span>
            </div>
            <PieChartComp current={waterData.currentIntake} goal={waterData.dailyGoal} />
          </div>

          {/* Water Intake Chart Card */}
          <div style={styles.cardLarge}>
            <div style={styles.cardHeader}>
              <span style={styles.cardIcon}>📊</span>
              <span style={styles.cardTitle}>Water Intake</span>
            </div>
            <WeeklyChart data={waterData.weeklyData} goal={waterData.dailyGoal} />
          </div>
        </div>

        {/* Add Water Section */}
        <div style={styles.addWaterSection}>
          <h2 style={styles.addWaterTitle}>Add Water</h2>
          
          <div style={styles.quickButtons}>
            {quickAmounts.map(amount => (
              <button
                key={amount}
                onClick={() => handleQuickAdd(amount)}
                style={styles.quickButton}
              >
                +{amount} ml
              </button>
            ))}
          </div>

          <div style={styles.customAdd}>
            <input
              type="number"
              placeholder="Custom amount (ml)"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              style={styles.customInput}
            />
            <button onClick={handleCustomAdd} style={styles.addButton}>
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    backgroundColor: '#f1f5f9'
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '32px 24px'
  },
  title: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: '24px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '24px',
    marginBottom: '32px'
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
    transition: 'transform 0.2s ease',
  },
  cardLarge: {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
    gridColumn: 'span 1'
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '16px'
  },
  cardIcon: {
    fontSize: '24px'
  },
  cardTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#475569'
  },
  intakeValue: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: '16px'
  },
  intakeGoal: {
    fontSize: '18px',
    color: '#94a3b8'
  },
  streakValue: {
    fontSize: '48px',
    fontWeight: '700',
    color: '#3b82f6',
    textAlign: 'center',
    marginTop: '24px'
  },
  streakText: {
    textAlign: 'center',
    color: '#64748b',
    fontSize: '14px',
    marginTop: '8px'
  },
  remainingValue: {
    fontSize: '36px',
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: '16px'
  },
  progressBar: {
    height: '12px',
    backgroundColor: '#e2e8f0',
    borderRadius: '6px',
    overflow: 'hidden',
    marginTop: '16px'
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3b82f6',
    borderRadius: '6px',
    transition: 'width 0.5s ease'
  },
  weeklyGoal: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#64748b',
    marginBottom: '16px'
  },
  weeklyChart: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: '100px',
    gap: '8px',
    marginTop: '16px'
  },
  barContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    flex: 1,
    gap: '8px'
  },
  barWrapper: {
    width: '100%',
    height: '80px',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center'
  },
  bar: {
    width: '100%',
    backgroundColor: '#3b82f6',
    borderRadius: '4px 4px 0 0',
    minHeight: '4px',
    transition: 'height 0.3s ease'
  },
  dayLabel: {
    fontSize: '11px',
    color: '#64748b',
    fontWeight: '500'
  },
  addWaterSection: {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '32px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)'
  },
  addWaterTitle: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: '24px'
  },
  quickButtons: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    marginBottom: '24px'
  },
  quickButton: {
    padding: '12px 24px',
    fontSize: '15px',
    fontWeight: '600',
    color: '#3b82f6',
    backgroundColor: '#e0f2fe',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  },
  customAdd: {
    display: 'flex',
    gap: '12px'
  },
  customInput: {
    flex: 1,
    padding: '12px 16px',
    fontSize: '15px',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    outline: 'none'
  },
  addButton: {
    padding: '12px 32px',
    fontSize: '15px',
    fontWeight: '600',
    color: '#ffffff',
    backgroundColor: '#3b82f6',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  }
};

export default Dashboard;
