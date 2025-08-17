
"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartConfig = {
  y: {
    label: "Messages",
    color: "hsl(var(--chart-1))",
  },
};

interface ChannelActivityChartProps {
    data: any[];
    dataKey: string;
}

export function ChannelActivityChart({ data, dataKey }: ChannelActivityChartProps) {
  return (
    <ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full">
      <BarChart accessibilityLayer data={data} margin={{ top: 20 }}>
        <CartesianGrid horizontal={true} vertical={false} strokeDasharray="3 3"/>
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
        />
        <XAxis dataKey={dataKey} type="category" tickLine={false} tickMargin={10} axisLine={false} />
        <Tooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dot" />}
          />
        <Bar
          dataKey="y"
          fill="var(--color-y)"
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ChartContainer>
  );
}

    