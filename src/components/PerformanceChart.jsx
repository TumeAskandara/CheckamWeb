import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import "../styles/PerformanceChart.css";

const data = [
  { name: "Mon", Users: 400, Sales: 240 },
  { name: "Tue", Users: 300, Sales: 139 },
  { name: "Wed", Users: 200, Sales: 980 },
  { name: "Thu", Users: 278, Sales: 390 },
  { name: "Fri", Users: 189, Sales: 480 },
  { name: "Sat", Users: 239, Sales: 380 },
  { name: "Sun", Users: 349, Sales: 430 },
];

const PerformanceChart = () => {
  return (
    <div className="chart-container">
      <h2>System Performance</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="Users" stroke="#8884d8" strokeWidth={2} />
          <Line type="monotone" dataKey="Sales" stroke="#82ca9d" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PerformanceChart;
