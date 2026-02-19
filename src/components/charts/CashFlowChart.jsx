import React, { useState } from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react'
import Badge from '../ui/Badge.jsx'
import { cn } from '../../lib/utils.js'

const data = [
  {
    name: 'Mon',
    income: 2000,
    expense: 1200,
    net: 800,
  },
  {
    name: 'Tue',
    income: 1800,
    expense: 1400,
    net: 400,
  },
  {
    name: 'Wed',
    income: 2500,
    expense: 9800,
    net: -7300,
  },
  {
    name: 'Thu',
    income: 1600,
    expense: 1100,
    net: 500,
  },
  {
    name: 'Fri',
    income: 2200,
    expense: 1800,
    net: 400,
  },
  {
    name: 'Sat',
    income: 1900,
    expense: 1300,
    net: 600,
  },
  {
    name: 'Sun',
    income: 2100,
    expense: 1500,
    net: 600,
  },
]

// Custom Tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const income = payload.find(p => p.dataKey === 'income')?.value || 0
    const expense = payload.find(p => p.dataKey === 'expense')?.value || 0
    const net = income - expense

    return (
      <div className="bg-card/95 backdrop-blur-xl border border-white/10 rounded-xl p-4 shadow-2xl shadow-black/20 animate-scale-in">
        <p className="text-sm font-bold text-white mb-3">{label}</p>
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-500"></div>
              <span className="text-xs text-secondary">Income</span>
            </div>
            <span className="text-sm font-bold text-success">${income.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-red-500 to-pink-500"></div>
              <span className="text-xs text-secondary">Expense</span>
            </div>
            <span className="text-sm font-bold text-error">${expense.toLocaleString()}</span>
          </div>
          <div className="border-t border-white/10 pt-2 mt-2">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-white font-medium">Net</span>
              <span className={cn(
                "text-sm font-bold",
                net >= 0 ? "text-success" : "text-error"
              )}>
                {net >= 0 ? '+' : ''}${net.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    )
  }
  return null
}

// Custom Dot for active point
const CustomDot = (props) => {
  const { cx, cy, payload, dataKey } = props
  
  if (payload.name === 'Wed') {
    return (
      <g>
        <circle
          cx={cx}
          cy={cy}
          r={6}
          fill={dataKey === 'income' ? '#10b981' : '#ef4444'}
          stroke="white"
          strokeWidth={2}
          className="animate-pulse"
        />
        <circle
          cx={cx}
          cy={cy}
          r={10}
          fill={dataKey === 'income' ? '#10b981' : '#ef4444'}
          opacity={0.2}
          className="animate-ping"
        />
      </g>
    )
  }
  return null
}

export default function CashFlowChart() {
  const [hoveredDay, setHoveredDay] = useState(null)

  // Calculate totals
  const totalIncome = data.reduce((sum, item) => sum + item.income, 0)
  const totalExpense = data.reduce((sum, item) => sum + item.expense, 0)
  const netProfit = totalIncome - totalExpense

  return (
    <div className="flex flex-col h-full">
      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="p-3 rounded-xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 hover:scale-105 transition-all">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500">
              <TrendingUp size={12} className="text-white" />
            </div>
            <span className="text-xs text-secondary">Total Income</span>
          </div>
          <p className="text-lg font-bold text-success">${(totalIncome / 1000).toFixed(1)}k</p>
        </div>

        <div className="p-3 rounded-xl bg-gradient-to-br from-red-500/10 to-pink-500/10 border border-red-500/20 hover:scale-105 transition-all">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-red-500 to-pink-500">
              <TrendingDown size={12} className="text-white" />
            </div>
            <span className="text-xs text-secondary">Total Expense</span>
          </div>
          <p className="text-lg font-bold text-error">${(totalExpense / 1000).toFixed(1)}k</p>
        </div>

        <div className={cn(
          "p-3 rounded-xl border hover:scale-105 transition-all",
          netProfit >= 0 
            ? "bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-500/20"
            : "bg-gradient-to-br from-red-500/10 to-pink-500/10 border-red-500/20"
        )}>
          <div className="flex items-center gap-2 mb-2">
            <div className={cn(
              "p-1.5 rounded-lg bg-gradient-to-br",
              netProfit >= 0 ? "from-blue-500 to-cyan-500" : "from-red-500 to-pink-500"
            )}>
              <DollarSign size={12} className="text-white" />
            </div>
            <span className="text-xs text-secondary">Net Profit</span>
          </div>
          <p className={cn(
            "text-lg font-bold",
            netProfit >= 0 ? "text-accent-blue" : "text-error"
          )}>
            {netProfit >= 0 ? '+' : ''}${(Math.abs(netProfit) / 1000).toFixed(1)}k
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="flex-1 min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            onMouseMove={(e) => {
              if (e && e.activeLabel) {
                setHoveredDay(e.activeLabel)
              }
            }}
            onMouseLeave={() => setHoveredDay(null)}
          >
            <defs>
              {/* Income Gradient */}
              <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
              
              {/* Expense Gradient */}
              <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ef4444" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="rgba(255,255,255,0.05)" 
              vertical={false}
            />
            
            <XAxis
              dataKey="name"
              stroke="rgba(255,255,255,0.3)"
              style={{
                fontSize: '12px',
                fill: 'rgba(255,255,255,0.5)',
              }}
              tickLine={false}
              axisLine={false}
            />
            
            <YAxis
              stroke="rgba(255,255,255,0.3)"
              style={{
                fontSize: '12px',
                fill: 'rgba(255,255,255,0.5)',
              }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
            />
            
            <Tooltip content={<CustomTooltip />} cursor={false} />
            
            {/* Expense Area (behind) */}
            <Area
              type="monotone"
              dataKey="expense"
              stroke="#ef4444"
              strokeWidth={3}
              fill="url(#expenseGradient)"
              dot={<CustomDot />}
              activeDot={{
                r: 6,
                fill: '#ef4444',
                stroke: '#fff',
                strokeWidth: 2,
              }}
            />
            
            {/* Income Area (front) */}
            <Area
              type="monotone"
              dataKey="income"
              stroke="#10b981"
              strokeWidth={3}
              fill="url(#incomeGradient)"
              dot={<CustomDot />}
              activeDot={{
                r: 6,
                fill: '#10b981',
                stroke: '#fff',
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-500"></div>
          <span className="text-xs text-secondary">Income</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-red-500 to-pink-500"></div>
          <span className="text-xs text-secondary">Expense</span>
        </div>
        {hoveredDay && (
          <Badge variant="neutral" size="sm" className="animate-fade-in">
            {hoveredDay}
          </Badge>
        )}
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }

        @keyframes ping {
          75%, 100% {
            transform: scale(2);
            opacity: 0;
          }
        }
        
        .animate-ping {
          animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>
    </div>
  )
}