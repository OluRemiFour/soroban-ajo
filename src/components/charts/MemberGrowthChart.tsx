import React from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts'

interface GrowthData {
  month: string
  members: number
}

interface MemberGrowthChartProps {
  data?: GrowthData[]
}

const defaultData: GrowthData[] = [
  { month: 'Jan', members: 120 },
  { month: 'Feb', members: 154 },
  { month: 'Mar', members: 189 },
  { month: 'Apr', members: 210 },
  { month: 'May', members: 245 },
  { month: 'Jun', members: 312 },
]

export const MemberGrowthChart: React.FC<MemberGrowthChartProps> = ({ data = defaultData }) => {
  return (
    <div className="w-full h-[300px] card-default p-4">
      <h3 className="text-lg font-semibold mb-4 text-surface-900">Member Growth</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid-line)" vertical={false} />
          <XAxis 
            dataKey="month" 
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
          <Line
            type="stepAfter"
            dataKey="members"
            stroke="var(--chart-tertiary)"
            strokeWidth={3}
            dot={{ r: 4, fill: 'var(--chart-tertiary)', strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 6, strokeWidth: 0 }}
            name="Total Members"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
