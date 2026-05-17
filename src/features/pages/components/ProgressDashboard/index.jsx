// DashboardCards.jsx
import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import './style.css';

// Sample data matching the image pattern (0 to 0 with fluctuations)
const activeUsersData = [
  { name: 'Jan', value: 45 },
  { name: 'Feb', value: 52 },
  { name: 'Mar', value: 38 },
  { name: 'Apr', value: 65 },
  { name: 'May', value: 48 },
  { name: 'Jun', value: 70 },
  { name: 'Jul', value: 85 },
  { name: 'Aug', value: 55 },
  { name: 'Sep', value: 72 },
  { name: 'Oct', value: 68 },
  { name: 'Nov', value: 90 },
  { name: 'Dec', value: 100 },
];

const totalUsersData = [
  { name: 'Week 1', count: 120 },
  { name: 'Week 2', count: 135 },
  { name: 'Week 3', count: 150 },
  { name: 'Week 4', count: 180 },
];

const ActiveUsersCard = () => {
  return (
    <div className="card active-users-card">
      <div className="card-header">
        <h3>Active Users</h3>
        <span className="period">This month</span>
      </div>
      <div className="card-value">
        98.2K <span className="trend up">↑ 12.5%</span>
      </div>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={activeUsersData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" vertical={false} />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#999' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#999' }} domain={[0, 120]} />
            <Tooltip />
            <Area type="monotone" dataKey="value" stroke="#8884d8" strokeWidth={2} fill="url(#colorActive)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="card-footer">
        <span>vs last month: +12.5%</span>
        <span className="detail-link">View details →</span>
      </div>
    </div>
  );
};

const TotalUsersCard = () => {
  return (
    <div className="card total-users-card">
      <div className="card-header">
        <h3>Total Users</h3>
        <span className="period">Last 4 weeks</span>
      </div>
      <div className="card-value">
        254.8K <span className="trend up">↑ 8.2%</span>
      </div>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={totalUsersData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" vertical={false} />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#999' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#999' }} domain={[100, 200]} />
            <Tooltip />
            <Line type="monotone" dataKey="count" stroke="#82ca9d" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="card-footer">
        <span>vs last month: +8.2%</span>
        <span className="detail-link">View details →</span>
      </div>
    </div>
  );
};

const DashboardCards = () => {
  return (
    <div className="dashboard-container">
      <ActiveUsersCard />
      <TotalUsersCard />
    </div>
  );
};

export default DashboardCards;