import React from 'react'
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from 'recharts'

interface ContributionData {
  date: string
  amount: number
}

interface ContributionChartProps {
  data?: ContributionData[]
}

const defaultData: ContributionData[] = [
  { date: 'Mon', amount: 1200 },
  { date: 'Tue', amount: 1900 },
  { date: 'Wed', amount: 1500 },
  { date: 'Thu', amount: 2800 },
  { date: 'Fri', amount: 2200 },
  { date: 'Sat', amount: 3400 },
  { date: 'Sun', amount: 3100 },
]

export const ContributionChart: React.FC<ContributionChartProps> = ({ data = defaultData }) => {
  return (
    <div className="w-full h-[300px] card-default p-4">
      <h3 className="text-lg font-semibold mb-4 text-surface-900">Contribution Trends</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorContribution" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--chart-primary)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--chart-primary)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid-line)" vertical={false} />
          <XAxis 
            dataKey="date" 
            tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} 
            axisLine={false} 
            tickLine={false} 
            dy={10} 
          />
          <YAxis 
            tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} 
            axisLine={false} 
            tickLine={false} 
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--chart-tooltip-bg)',
              borderColor: 'var(--chart-tooltip-border)',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-md)',
              fontSize: '12px'
            }}
          />
          <Area
            type="monotone"
            dataKey="amount"
            stroke="var(--chart-primary)"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorContribution)"
            name="Amount ($)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
