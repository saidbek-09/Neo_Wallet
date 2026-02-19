import React from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

const data = [
  {
    name: 'Jan',
    balance: 12000,
  },
  {
    name: 'Feb',
    balance: 19000,
  },
  {
    name: 'Mar',
    balance: 15000,
  },
  {
    name: 'Apr',
    balance: 22000,
  },
  {
    name: 'May',
    balance: 28000,
  },
  {
    name: 'Jun',
    balance: 26000,
  },
  {
    name: 'Jul',
    balance: 34000,
  },
]

// Custom Tooltip komponenti
const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-elevated/95 backdrop-blur-sm border border-white/10 rounded-lg p-3 shadow-lg">
        <p className="text-xs text-secondary mb-1">{payload[0].payload.name}</p>
        <p className="text-sm font-bold text-white">
          ${payload[0].value.toLocaleString()}
        </p>
        <div className="mt-1 flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-accent-purple"></div>
          <span className="text-xs text-accent-purple">Balance</span>
        </div>
      </div>
    )
  }
  return null
}

export default function BalanceChart() {
  return (
    <div className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart 
          data={data}
          margin={{ top: 5, right: 5, left: -20, bottom: 5 }}
        >
          {/* Grid lines */}
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke="#2a2a3a" 
            vertical={false}
            opacity={0.3}
          />
          
          {/* X Axis */}
          <XAxis
            dataKey="name"
            stroke="#6b6b7b"
            fontSize={10}
            tickLine={false}
            axisLine={false}
            tick={{ fill: '#6b6b7b' }}
          />
          
          {/* Y Axis */}
          <YAxis
            stroke="#6b6b7b"
            fontSize={10}
            tickLine={false}
            axisLine={false}
            tick={{ fill: '#6b6b7b' }}
            tickFormatter={(value) => `$${value / 1000}k`}
          />
          
          {/* Custom Tooltip */}
          <Tooltip
            content={<CustomTooltip />}
            cursor={{
              stroke: '#8b5cf6',
              strokeWidth: 1,
              strokeDasharray: '4 4',
            }}
          />
          
          {/* Gradient Definition */}
          <defs>
            <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
            </linearGradient>
          </defs>
          
          {/* Line with animation */}
          <Line
            type="monotone"
            dataKey="balance"
            stroke="#8b5cf6"
            strokeWidth={3}
            dot={{
              r: 4,
              fill: '#8b5cf6',
              strokeWidth: 2,
              stroke: '#fff',
            }}
            activeDot={{
              r: 6,
              fill: '#fff',
              stroke: '#8b5cf6',
              strokeWidth: 2,
            }}
            animationDuration={1500}
            animationEasing="ease-in-out"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}