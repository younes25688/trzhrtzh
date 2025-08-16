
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
  { channel: "#general", messages: 450 },
  { channel: "#gaming", messages: 920 },
  { channel: "#music", messages: 680 },
  { channel: "#memes", messages: 240 },
  { channel: "#random", messages: 120 },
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
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full">
          <BarChart accessibilityLayer data={chartData} layout="vertical" margin={{ left: 0, right: 10 }}>
            <CartesianGrid horizontal={false} vertical={false} />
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
