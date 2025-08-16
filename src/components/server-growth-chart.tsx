
"use client";

import { TrendingUp } from "lucide-react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis, Tooltip } from "recharts";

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
    <Card className="relative transition-transform duration-300 ease-in-out hover:scale-[1.02] hover:z-10 hover:shadow-xl">
      <CardHeader>
        <CardTitle>Server Growth</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full">
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: -20,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} horizontal={false} />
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
            <Line
              dataKey="members"
              type="monotone"
              stroke="var(--color-members)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
