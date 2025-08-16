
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

const chartData = [
  { channel: "#general", messages: 1860 },
  { channel: "#gaming", messages: 3050 },
  { channel: "#memes", messages: 2370 },
  { channel: "#music", messages: 730 },
  { channel: "#support", messages: 2090 },
  { channel: "#dev-talk", messages: 2140 },
];

const chartConfig = {
  messages: {
    label: "Messages",
    color: "hsl(var(--chart-1))",
  },
};

export function ChannelActivityChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Channel Activity</CardTitle>
        <CardDescription>Most active channels by message count</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full">
          <BarChart accessibilityLayer data={chartData} layout="vertical" margin={{ left: 10, right:10 }}>
            <CartesianGrid horizontal={false} />
            <YAxis
              dataKey="channel"
              type="category"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              className="text-xs"
            />
            <XAxis dataKey="messages" type="number" hide />
            <Tooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" hideLabel />}
              />
            <Bar
              dataKey="messages"
              layout="vertical"
              fill="var(--color-messages)"
              radius={4}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
