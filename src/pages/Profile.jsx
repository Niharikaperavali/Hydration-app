import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, waterData, updateGoal, resetDaily, logout } = useUser();
  const [newGoal, setNewGoal] = useState(waterData.dailyGoal);
  const navigate = useNavigate();

  const handleUpdateGoal = () => {
    if (newGoal >= 500 && newGoal <= 10000) {
      updateGoal(newGoal);
      alert('Daily goal updated successfully!');
    } else {
      alert('Please enter a goal between 500 and 10000 ml');
    }
  };

  const handleResetDaily = () => {
    if (window.confirm('Are you sure you want to reset today\'s intake?')) {
      resetDaily();
      alert('Daily intake reset successfully!');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div style={styles.page}>
      <Navbar />
      
      <div style={styles.container}>
        <h1 style={styles.title}>Profile</h1>

        <div style={styles.grid}>
          {/* User Info Card */}
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.icon}>👤</span>
              <h2 style={styles.cardTitle}>User Information</h2>
            </div>
            
            <div style={styles.infoSection}>
              <div style={styles.infoItem}>
                <span style={styles.infoLabel}>Name</span>
                <span style={styles.infoValue}>{user?.name || 'User'}</span>
              </div>
              
              <div style={styles.infoItem}>
                <span style={styles.infoLabel}>Email</span>
                <span style={styles.infoValue}>{user?.email}</span>
              </div>
              
              <div style={styles.infoItem}>
                <span style={styles.infoLabel}>Current Streak</span>
                <span style={styles.infoValue}>{waterData.streak} days 🔥</span>
              </div>
            </div>
          </div>

          {/* Settings Card */}
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.icon}>⚙️</span>
              <h2 style={styles.cardTitle}>Settings</h2>
            </div>

            <div style={styles.settingSection}>
              <label style={styles.label}>Daily Water Goal (ml)</label>
              <div style={styles.inputGroup}>
                <input
                  type="number"
                  value={newGoal}
                  onChange={(e) => setNewGoal(parseInt(e.target.value))}
                  style={styles.input}
                  min="500"
                  max="10000"
                  step="100"
                />
                <button onClick={handleUpdateGoal} style={styles.updateButton}>
                  Update
                </button>
              </div>
              <p style={styles.hint}>Recommended: 2000-3000 ml per day</p>
            </div>

            <div style={styles.presetSection}>
              <p style={styles.presetLabel}>Quick Presets:</p>
              <div style={styles.presetButtons}>
                <button onClick={() => setNewGoal(1500)} style={styles.presetButton}>
                  1500 ml
                </button>
                <button onClick={() => setNewGoal(2000)} style={styles.presetButton}>
                  2000 ml
                </button>
                <button onClick={() => setNewGoal(2500)} style={styles.presetButton}>
                  2500 ml
                </button>
                <button onClick={() => setNewGoal(3000)} style={styles.presetButton}>
                  3000 ml
                </button>
              </div>
            </div>
          </div>

          {/* Stats Card */}
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.icon}>📊</span>
              <h2 style={styles.cardTitle}>Statistics</h2>
            </div>

            <div style={styles.statsGrid}>
              <div style={styles.statBox}>
                <div style={styles.statValue}>{waterData.currentIntake}</div>
                <div style={styles.statLabel}>Today's Intake (ml)</div>
              </div>

              <div style={styles.statBox}>
                <div style={styles.statValue}>{waterData.dailyGoal}</div>
                <div style={styles.statLabel}>Daily Goal (ml)</div>
              </div>

              <div style={styles.statBox}>
                <div style={styles.statValue}>
                  {Math.round((waterData.currentIntake / waterData.dailyGoal) * 100)}%
                </div>
                <div style={styles.statLabel}>Goal Completion</div>
              </div>

              <div style={styles.statBox}>
                <div style={styles.statValue}>{waterData.streak}</div>
                <div style={styles.statLabel}>Day Streak</div>
              </div>
            </div>
          </div>

          {/* Actions Card */}
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.icon}>🔧</span>
              <h2 style={styles.cardTitle}>Actions</h2>
            </div>

            <div style={styles.actionSection}>
              <button onClick={handleResetDaily} style={styles.resetButton}>
                <span style={styles.buttonIcon}>🔄</span>
                Reset Today's Intake
              </button>

              <button onClick={handleLogout} style={styles.logoutButton}>
                <span style={styles.buttonIcon}>🚪</span>
                Logout
              </button>
            </div>

            <div style={styles.warningBox}>
              <span style={styles.warningIcon}>⚠️</span>
              <p style={styles.warningText}>
                Resetting daily intake will clear your progress for today but won't affect your streak.
              </p>
            </div>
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
    maxWidth: '1200px',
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
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '24px'
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)'
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '24px',
    paddingBottom: '16px',
    borderBottom: '2px solid #f1f5f9'
  },
  icon: {
    fontSize: '28px'
  },
  cardTitle: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#1e293b',
    margin: 0
  },
  infoSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  infoItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 16px',
    backgroundColor: '#f8fafc',
    borderRadius: '8px'
  },
  infoLabel: {
    fontSize: '14px',
    color: '#64748b',
    fontWeight: '500'
  },
  infoValue: {
    fontSize: '15px',
    color: '#1e293b',
    fontWeight: '600'
  },
  settingSection: {
    marginBottom: '24px'
  },
  label: {
    display: 'block',
    fontSize: '14px',
    fontWeight: '600',
    color: '#475569',
    marginBottom: '8px'
  },
  inputGroup: {
    display: 'flex',
    gap: '12px'
  },
  input: {
    flex: 1,
    padding: '12px 16px',
    fontSize: '15px',
    border: '2px solid #e2e8f0',
    borderRadius: '8px',
    outline: 'none'
  },
  updateButton: {
    padding: '12px 24px',
    fontSize: '15px',
    fontWeight: '600',
    color: '#ffffff',
    backgroundColor: '#3b82f6',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer'
  },
  hint: {
    fontSize: '13px',
    color: '#94a3b8',
    marginTop: '8px',
    marginBottom: 0
  },
  presetSection: {
    paddingTop: '16px',
    borderTop: '1px solid #e2e8f0'
  },
  presetLabel: {
    fontSize: '14px',
    color: '#64748b',
    marginBottom: '12px',
    fontWeight: '500'
  },
  presetButtons: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap'
  },
  presetButton: {
    padding: '8px 16px',
    fontSize: '14px',
    fontWeight: '500',
    color: '#3b82f6',
    backgroundColor: '#e0f2fe',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '16px'
  },
  statBox: {
    textAlign: 'center',
    padding: '16px',
    backgroundColor: '#f8fafc',
    borderRadius: '12px'
  },
  statValue: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#3b82f6',
    marginBottom: '4px'
  },
  statLabel: {
    fontSize: '12px',
    color: '#64748b'
  },
  actionSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '16px'
  },
  resetButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '12px',
    fontSize: '15px',
    fontWeight: '600',
    color: '#f59e0b',
    backgroundColor: '#fef3c7',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer'
  },
  logoutButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '12px',
    fontSize: '15px',
    fontWeight: '600',
    color: '#ffffff',
    backgroundColor: '#ef4444',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer'
  },
  buttonIcon: {
    fontSize: '18px'
  },
  warningBox: {
    display: 'flex',
    gap: '12px',
    padding: '12px',
    backgroundColor: '#fef3c7',
    borderRadius: '8px',
    border: '1px solid #fde68a'
  },
  warningIcon: {
    fontSize: '20px'
  },
  warningText: {
    fontSize: '13px',
    color: '#92400e',
    margin: 0,
    lineHeight: '1.5'
  }
};

export default Profile;
