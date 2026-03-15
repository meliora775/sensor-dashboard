import React from "react";
import { ResponsiveContainer } from "recharts";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

function ChartPanel({ title, dataKey, data }) {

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
        color: "1f2937"
      }}>

        {title}
      </h3>

      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data}>
          <CartesianGrid stroke="#2a313c" strokeDasharray="3 3" />

          <XAxis dataKey="time" tickCount={8} tick={{ fontSize: 12 }} />

          <YAxis tick={{ fontSize: 12 }} width={40} />
          <Tooltip 
            content={{
              borderRadius: "8px",
              border: "none",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
            }}
          />

          <Line
            type="monotone"
            dataKey={dataKey}
            stroke="#f97316"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6 }}
            animationDuration={400}
          />

        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}

export default ChartPanel;