
"use client";

import { TrendingUp } from "lucide-react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis, Tooltip, Area, AreaChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartData = [
  { month: "Jan", members: 186 },
  { month: "Feb", members: 205 },
  { month: "Mar", members: 197 },
  { month: "Apr", members: 223 },
  { month: "May", members: 194 },
  { month: "Jun", members: 249 },
];

const chartConfig = {
  members: {
    label: "Members",
    color: "hsl(var(--chart-1))",
  },
};

export function ServerGrowthChart() {
  return (
    <Card className="relative transition-all duration-300 ease-in-out hover:scale-[1.02] hover:z-10 hover:shadow-lg">
      <CardHeader>
        <CardTitle>Server Growth</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full">
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: -20,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} horizontal={true} />
             <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.toString()}
              domain={[160, 260]}
            />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <Tooltip
              cursor={{stroke: 'hsl(var(--border))', strokeWidth: 2, strokeDasharray: "3 3"}}
              content={<ChartTooltipContent indicator="dot" hideLabel />}
            />
            <defs>
                <linearGradient id="fillMembers" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--color-members)"
                    stopOpacity={0.8}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-members)"
                    stopOpacity={0.1}
                  />
                </linearGradient>
              </defs>
            <Area
                dataKey="members"
                type="monotone"
                fill="url(#fillMembers)"
                strokeWidth={2}
                stackId="a"
              />
            <Line
              dataKey="members"
              type="monotone"
              stroke="var(--color-members)"
              strokeWidth={2}
              dot={false}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
