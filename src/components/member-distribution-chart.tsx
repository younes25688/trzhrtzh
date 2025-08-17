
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
  { name: "New Members", value: 400, fill: "var(--color-NewMembers)" },
  { name: "Old Members", value: 300, fill: "var(--color-OldMembers)" },
  { name: "Inactive", value: 300, fill: "var(--color-Inactive)" },
];

const chartConfig = {
    members: {
      label: "Members",
    },
    NewMembers: {
      label: "New Members",
      color: "hsl(var(--chart-1))",
    },
    OldMembers: {
      label: "Old Members",
      color: "hsl(var(--chart-2))",
    },
    Inactive: {
      label: "Inactive",
      color: "hsl(var(--chart-5))",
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
              cy="45%"
              labelLine={false}
              outerRadius={80}
              innerRadius={60}
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <Legend
                iconType="circle"
                layout="horizontal"
                verticalAlign="bottom"
                align="center"
                wrapperStyle={{paddingTop: 20}}
              />
          </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
