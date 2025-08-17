
"use client";

import { TrendingUp, MessageCircle } from "lucide-react";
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
  { month: "Jan", members: 1200 },
  { month: "Feb", members: 2400 },
  { month: "Mar", members: 2800 },
  { month: "Apr", members: 2500 },
  { month: "May", members: 4200 },
  { month: "Jun", members: 4400 },
  { month: "Jul", members: 4000 },
  { month: "Aug", members: 4900 },
  { month: "Sep", members: 5300 },
  { month: "Oct", members: 5800 },
  { month: "Nov", members: 6200 },
  { month: "Dec", members: 6500 },
];

const chartConfig = {
  members: {
    label: "Message Count",
    color: "hsl(var(--chart-1))",
  },
};

export function ServerGrowthChart() {
  return (
    <Card className="bg-card/50 backdrop-blur-sm h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-primary" />
            Monthly Message Growth
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full">
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 0,
              right: 20,
              top: 5,
              bottom: 0,
            }}
          >
            <CartesianGrid vertical={false} horizontal={true} strokeDasharray="3 3" />
             <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.toString()}
            />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <Tooltip
              cursor={{stroke: 'hsl(var(--border))', strokeWidth: 2, strokeDasharray: "3 3"}}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <defs>
                <linearGradient id="fillMembers" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--color-members)"
                    stopOpacity={0.4}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-members)"
                    stopOpacity={0.05}
                  />
                </linearGradient>
              </defs>
            <Area
                dataKey="members"
                type="monotone"
                fill="url(#fillMembers)"
                stroke="var(--color-members)"
                strokeWidth={2}
                stackId="a"
              />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
