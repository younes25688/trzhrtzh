
"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { BarChart as BarChartIcon } from "lucide-react";

const chartData = [
    { day: "Mon", messages: 80 },
    { day: "Tue", messages: 120 },
    { day: "Wed", messages: 160 },
    { day: "Thu", messages: 180 },
    { day: "Fri", messages: 160 },
    { day: "Sat", messages: 120 },
    { day: "Sun", messages: 80 },
];

const chartConfig = {
  messages: {
    label: "Messages",
    color: "hsl(var(--chart-1))",
  },
};

export function ChannelActivityChart() {
  return (
    <Card className="bg-card/50 backdrop-blur-sm h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <BarChartIcon className="h-5 w-5 text-primary" />
            Weekly Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full">
          <BarChart accessibilityLayer data={chartData} margin={{ top: 20 }}>
            <CartesianGrid horizontal={true} vertical={false} strokeDasharray="3 3"/>
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <XAxis dataKey="day" type="category" tickLine={false} tickMargin={10} axisLine={false} />
            <Tooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
            <Bar
              dataKey="messages"
              fill="var(--color-messages)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
