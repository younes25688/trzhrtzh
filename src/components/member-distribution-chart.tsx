
"use client";

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import { Users } from "lucide-react";

const data = [
  { name: "New Members", value: 400 },
  { name: "Old Members", value: 300 },
  { name: "Inactive", value: 300 },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

const chartConfig = {
    members: {
      label: "Members",
    },
    "New Members": {
      label: "New Members",
      color: "hsl(var(--chart-1))",
    },
    "Old Members": {
      label: "Old Members",
      color: "hsl(var(--chart-2))",
    },
    "Inactive": {
      label: "Inactive",
      color: "hsl(var(--chart-3))",
    },
  }

export function MemberDistributionChart() {
  return (
    <Card className="bg-card/50 backdrop-blur-sm h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Member Distribution
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-square h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel indicator="dot" />}
            />
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={100}
              innerRadius={70}
              fill="#8884d8"
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={`var(--color-${entry.name.replace(/ /g, "")})`} />
              ))}
            </Pie>
            <Legend iconType="circle" />
          </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
