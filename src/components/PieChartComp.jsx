import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const PieChartComp = ({ current, goal }) => {
  const percentage = Math.min((current / goal) * 100, 100);
  const remaining = Math.max(goal - current, 0);

  const data = [
    { name: 'Drank', value: current },
    { name: 'Remaining', value: remaining }
  ];

  const COLORS = ['#3b82f6', '#e2e8f0'];

  return (
    <div style={styles.container}>
      <div style={styles.chartWrapper}>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              startAngle={90}
              endAngle={-270}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        
        <div style={styles.centerText}>
          <div style={styles.percentage}>{Math.round(percentage)}%</div>
          <div style={styles.amount}>{current} ml</div>
        </div>
      </div>

      <div style={styles.legend}>
        <div style={styles.legendItem}>
          <div style={{...styles.legendDot, backgroundColor: '#3b82f6'}}></div>
          <div>
            <div style={styles.legendValue}>{current} ml</div>
            <div style={styles.legendLabel}>Drank</div>
          </div>
        </div>
        
        <div style={styles.legendItem}>
          <div style={{...styles.legendDot, backgroundColor: '#e2e8f0'}}></div>
          <div>
            <div style={styles.legendValue}>{remaining} ml</div>
            <div style={styles.legendLabel}>Remaining</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    width: '100%'
  },
  chartWrapper: {
    position: 'relative',
    height: '200px'
  },
  centerText: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    textAlign: 'center'
  },
  percentage: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#1e293b'
  },
  amount: {
    fontSize: '14px',
    color: '#64748b',
    marginTop: '4px'
  },
  legend: {
    display: 'flex',
    justifyContent: 'space-around',
    marginTop: '16px',
    gap: '16px'
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  legendDot: {
    width: '12px',
    height: '12px',
    borderRadius: '50%'
  },
  legendValue: {
    fontSize: '15px',
    fontWeight: '600',
    color: '#1e293b'
  },
  legendLabel: {
    fontSize: '12px',
    color: '#64748b'
  }
};

export default PieChartComp;
