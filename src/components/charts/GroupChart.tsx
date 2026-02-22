import React from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts'

interface GroupData {
  name: string
  active: number
  completed: number
}

interface GroupChartProps {
  data?: GroupData[]
}

const defaultData: GroupData[] = [
  { name: 'Cycle 1', active: 4, completed: 2 },
  { name: 'Cycle 2', active: 7, completed: 5 },
  { name: 'Cycle 3', active: 5, completed: 8 },
  { name: 'Cycle 4', active: 9, completed: 4 },
]

export const GroupChart: React.FC<GroupChartProps> = ({ data = defaultData }) => {
  return (
    <div className="w-full h-[300px] card-default p-4">
      <h3 className="text-lg font-semibold mb-4 text-surface-900">Group Activity</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid-line)" vertical={false} />
          <XAxis 
            dataKey="name" 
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
            cursor={{ fill: 'rgba(99, 102, 241, 0.05)' }}
            contentStyle={{
              backgroundColor: 'var(--chart-tooltip-bg)',
              borderColor: 'var(--chart-tooltip-border)',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-md)',
              fontSize: '12px'
            }}
          />
          <Legend 
            verticalAlign="top" 
            align="right" 
            iconType="circle"
            wrapperStyle={{ paddingBottom: '20px', fontSize: '12px' }}
          />
          <Bar 
            dataKey="active" 
            fill="var(--chart-primary)" 
            radius={[4, 4, 0, 0]} 
            name="Active Groups" 
            barSize={32}
          />
          <Bar 
            dataKey="completed" 
            fill="var(--chart-secondary)" 
            radius={[4, 4, 0, 0]} 
            name="Completed Cycles" 
            barSize={32}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
