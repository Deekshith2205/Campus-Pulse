"use client"

import { Pie, PieChart, Cell, Tooltip } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

const chartConfig = {
  count: { label: "Complaints" },
  Low: { color: "var(--chart-2)", label: "Low Priority" },
  Medium: { color: "var(--chart-4)", label: "Medium Priority" },
  High: { color: "var(--chart-3)", label: "High Priority" },
  Critical: { color: "var(--destructive)", label: "Critical" },
}

export function StaffPriorityChart({ data }: { data: { priority: string; count: number; fill: string }[] }) {
  // Map our dynamic data fills to the config keys so Shadcn handles colors
  const mappedData = data.map(d => {
    const configItem = chartConfig[d.priority as keyof typeof chartConfig];
    return {
      ...d,
      fill: (configItem && "color" in configItem) ? configItem.color : d.fill,
    };
  });

  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader>
        <CardTitle>Workload by Priority</CardTitle>
        <CardDescription>Active assignments priority breakdown</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full pb-0">
          <PieChart>
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={mappedData}
              dataKey="count"
              nameKey="priority"
              innerRadius={60}
              strokeWidth={5}
              paddingAngle={2}
            >
              {mappedData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <ChartLegend
              content={<ChartLegendContent nameKey="priority" />}
              className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
