import React from "react";
import { ResponsiveContainer } from "recharts";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";

function ChartPanel({ title, dataKey, data, unit = "" }) {

  // Format label for better display
  const formatLabel = (key) => {
    switch(key) {
      case 'temperature':
        return `Temperature (°C)`;
      case 'pressure':
        return `Pressure (kPa)`;
      case 'flow':
        return `Flow Rate (L/s)`;
      default:
        return key.charAt(0).toUpperCase() + key.slice(1);
    }
  };

  // Custom tooltip formatter
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          backgroundColor: '#1a1f24',
          padding: '10px',
          border: '1px solid #2a313c',
          borderRadius: '6px',
          color: '#e5e7eb'
        }}>
          <p style={{ margin: '0 0 5px 0', color: '#9aa8b9' }}>{label}</p>
          <p style={{ margin: 0, color: '#f97316' }}>
            {formatLabel(payload[0].dataKey)}: {payload[0].value}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{
      background: "rgb(20, 24, 28)",
      color: "white",
      padding: "20px",
      borderRadius: "10px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
      width: "100%",
      minWidth: "300px",
      flex: "1 1 450px"
    }}>

      <h3 style={{
        marginBottom: "16px",
        fontWeight: "600",
        color: "#f3f4f6",
        fontSize: "1.1rem"
      }}>
        {title}
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="#2a313c" strokeDasharray="3 3" />

          <XAxis 
            dataKey="time" 
            tick={{ fontSize: 12, fill: '#9aa8b9' }}
            tickLine={{ stroke: '#2a313c' }}
          />

          <YAxis 
            tick={{ fontSize: 12, fill: '#9aa8b9' }}
            tickLine={{ stroke: '#2a313c' }}
            width={40}
            domain={['auto', 'auto']}
          />
          
          <Tooltip content={<CustomTooltip />} />
          
          {/* Legend component */}
          <Legend 
            verticalAlign="top"
            height={36}
            iconType="circle"
            iconSize={8}
            wrapperStyle={{
              paddingBottom: '10px',
              color: '#e5e7eb'
            }}
            formatter={(value) => {
              // This formats the legend text
              const formatted = formatLabel(dataKey);
              return <span style={{ color: '#e5e7eb', fontSize: '13px' }}>{formatted}</span>;
            }}
          />

          <Line
            type="monotone"
            dataKey={dataKey}
            stroke="#f97316"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6, fill: '#f97316', stroke: '#fff' }}
            animationDuration={400}
            name={formatLabel(dataKey)} // This sets the legend name
          />

        </LineChart>
      </ResponsiveContainer>

      {/* min, max and avg stats */}
      {data.length > 0 && (
        <div style={{
          marginTop: '15px',
          display: 'flex',
          gap: '20px',
          justifyContent: 'flex-end',
          borderTop: '1px solid #2a313c',
          paddingTop: '12px',
          fontSize: '12px',
          color: '#9aa8b9'
        }}>
          <div>
            <span style={{ color: '#6b7280' }}>Min: </span>
            <span style={{ color: '#e5e7eb', fontWeight: 600 }}>
              {Math.min(...data.map(d => d[dataKey])).toFixed(1)}
            </span>
          </div>
          <div>
            <span style={{ color: '#6b7280' }}>Max: </span>
            <span style={{ color: '#e5e7eb', fontWeight: 600 }}>
              {Math.max(...data.map(d => d[dataKey])).toFixed(1)}
            </span>
          </div>
          <div>
            <span style={{ color: '#6b7280' }}>Avg: </span>
            <span style={{ color: '#e5e7eb', fontWeight: 600 }}>
              {(data.reduce((acc, d) => acc + d[dataKey], 0) / data.length).toFixed(1)}
            </span>
          </div>
        </div>
      )}
      
    </div>
  );
}

export default ChartPanel;