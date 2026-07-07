'use client'

import { Pie, PieChart, Cell, Label } from 'recharts'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'

const chartConfig = {
  present: { label: 'Present', color: '#16a34a' },
  late: { label: 'Late', color: '#d97706' },
  onLeave: { label: 'On Leave', color: '#7c3aed' },
  absent: { label: 'Absent', color: '#dc2626' },
} satisfies ChartConfig

const data = [
  { key: 'present', label: 'Present', value: 9, fill: '#16a34a' },
  { key: 'late', label: 'Late', value: 3, fill: '#d97706' },
  { key: 'onLeave', label: 'On Leave', value: 2, fill: '#7c3aed' },
  { key: 'absent', label: 'Absent', value: 2, fill: '#dc2626' },
]

export function AttendanceChart() {
  const total = data.reduce((s, d) => s + d.value, 0)
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
      <ChartContainer config={chartConfig} className="aspect-square h-[180px]">
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent nameKey="label" hideLabel />} />
          <Pie data={data} dataKey="value" nameKey="label" innerRadius={52} outerRadius={78} strokeWidth={2}>
            {data.map((d) => (
              <Cell key={d.key} fill={d.fill} />
            ))}
            <Label
              content={({ viewBox }) => {
                if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
                  return (
                    <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                      <tspan x={viewBox.cx} y={viewBox.cy} className="fill-foreground text-2xl font-bold">
                        {total}
                      </tspan>
                      <tspan x={viewBox.cx} y={(viewBox.cy ?? 0) + 18} className="fill-muted-foreground text-xs">
                        Total
                      </tspan>
                    </text>
                  )
                }
                return null
              }}
            />
          </Pie>
        </PieChart>
      </ChartContainer>
      <div className="grid w-full grid-cols-2 gap-3 sm:flex sm:flex-col">
        {data.map((d) => (
          <div key={d.key} className="flex items-center gap-2">
            <span className="size-2.5 rounded-full" style={{ backgroundColor: d.fill }} />
            <span className="text-sm text-muted-foreground">{d.label}</span>
            <span className="ml-auto text-sm font-semibold tabular-nums">{d.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
