import React from "react";
import { ResponsiveContainer } from "recharts";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const data = [
  { time: "10:00", temperature: 70 },
  { time: "10:05", temperature: 72 },
  { time: "10:10", temperature: 71 },
  { time: "10:15", temperature: 73 },
  { time: "10:20", temperature: 74 },
];

function ChartPanel() {
  return (
    <div style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
        width: "100%",
        }}>

        <h3>Temperature Trend</h3>

        <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
            <CartesianGrid stroke="#ccc" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line
            type="monotone"
            dataKey="temperature"
            stroke="#2563eb"
            strokeWidth={3}
            />
        </LineChart>
        </ResponsiveContainer>

    </div>
  );
}

export default ChartPanel;