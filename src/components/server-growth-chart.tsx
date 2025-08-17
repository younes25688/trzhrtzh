
"use client";

import { MessageCircle } from "lucide-react";
import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartConfig = {
  members: {
    label: "Messages",
    color: "hsl(var(--chart-1))",
  },
  y: {
    label: "Messages",
    color: "hsl(var(--chart-1))",
  }
};

interface ServerGrowthChartProps {
    data: any[];
    title: string;
    dataKey: string;
}

export function ServerGrowthChart({ data, title, dataKey }: ServerGrowthChartProps) {
  return (
    <Card className="bg-card/50 backdrop-blur-sm h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-primary" />
            {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full">
          <AreaChart
            accessibilityLayer
            data={data}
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
              dataKey={dataKey}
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
                    stopColor="var(--color-y)"
                    stopOpacity={0.4}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-y)"
                    stopOpacity={0.05}
                  />
                </linearGradient>
              </defs>
            <Area
                dataKey="y"
                type="monotone"
                fill="url(#fillMembers)"
                stroke="var(--color-y)"
                strokeWidth={2}
                stackId="a"
              />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
