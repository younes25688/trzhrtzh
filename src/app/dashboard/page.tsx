
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Users, MessageSquare, UserPlus, MessageCircle, BarChart as BarChartIcon } from "lucide-react";
import { ServerGrowthChart } from "@/components/server-growth-chart";
import { ChannelActivityChart } from "@/components/channel-activity-chart";
import { MemberDistributionChart } from "@/components/member-distribution-chart";
import { RecentActivity } from "@/components/recent-activity";
import { Button } from "@/components/ui/button";

const allTimeData = {
  totalMembers: 7,
  onlineNow: 2,
  messagesSent: 10876,
  newMembers: 2350,
  serverGrowth: [
    { x: "Jan", y: 1200 },
    { x: "Feb", y: 2400 },
    { x: "Mar", y: 2800 },
    { x: "Apr", y: 2500 },
    { x: "May", y: 4200 },
    { x: "Jun", y: 4400 },
    { x: "Jul", y: 4000 },
    { x: "Aug", y: 4900 },
    { x: "Sep", y: 5300 },
    { x: "Oct", y: 5800 },
    { x: "Nov", y: 6200 },
    { x: "Dec", y: 6500 },
  ],
  weeklyActivity: [
    { x: "Mon", y: 80 },
    { x: "Tue", y: 120 },
    { x: "Wed", y: 160 },
    { x: "Thu", y: 180 },
    { x: "Fri", y: 160 },
    { x: "Sat", y: 120 },
    { x: "Sun", y: 80 },
  ],
  memberDistribution: [
    { name: "New Members", value: 400, fill: "var(--color-NewMembers)" },
    { name: "Old Members", value: 300, fill: "var(--color-OldMembers)" },
    { name: "Inactive", value: 300, fill: "var(--color-Inactive)" },
  ],
};

const last30DaysData = {
    totalMembers: 7,
    onlineNow: 2,
    messagesSent: 4532,
    newMembers: 890,
    serverGrowth: [
        { x: "Day 1", y: 1100 },
        { x: "Day 8", y: 1500 },
        { x: "Day 15", y: 2200 },
        { x: "Day 22", y: 2600 },
        { x: "Day 30", y: 2800 },
    ],
    weeklyActivity: [
        { x: "Mon", y: 70 },
        { x: "Tue", y: 90 },
        { x: "Wed", y: 130 },
        { x: "Thu", y: 110 },
        { x: "Fri", y: 150 },
        { x: "Sat", y: 100 },
        { x: "Sun", y: 60 },
    ],
    memberDistribution: [
        { name: "New Members", value: 350, fill: "var(--color-NewMembers)" },
        { name: "Old Members", value: 250, fill: "var(--color-OldMembers)" },
        { name: "Inactive", value: 200, fill: "var(--color-Inactive)" },
    ],
};

const last7DaysData = {
    totalMembers: 7,
    onlineNow: 2,
    messagesSent: 1250,
    newMembers: 150,
    serverGrowth: [
        { x: "Sun", y: 50 },
        { x: "Mon", y: 80 },
        { x: "Tue", y: 120 },
        { x: "Wed", y: 100 },
        { x: "Thu", y: 150 },
        { x: "Fri", y: 200 },
        { x: "Sat", y: 180 },
    ],
    weeklyActivity: [
        { x: "Mon", y: 60 },
        { x: "Tue", y: 80 },
        { x: "Wed", y: 110 },
        { x: "Thu", y: 90 },
        { x: "Fri", y: 130 },
        { x: "Sat", y: 100 },
        { x: "Sun", y: 50 },
    ],
    memberDistribution: [
        { name: "New Members", value: 150, fill: "var(--color-NewMembers)" },
        { name: "Old Members", value: 450, fill: "var(--color-OldMembers)" },
        { name: "Inactive", value: 100, fill: "var(--color-Inactive)" },
    ],
};

const last24HoursData = {
    totalMembers: 7,
    onlineNow: 2,
    messagesSent: 340,
    newMembers: 25,
    serverGrowth: [
        { x: "12 AM", y: 10 },
        { x: "3 AM", y: 15 },
        { x: "6 AM", y: 20 },
        { x: "9 AM", y: 25 },
        { x: "12 PM", y: 30 },
        { x: "3 PM", y: 35 },
        { x: "6 PM", y: 40 },
        { x: "9 PM", y: 38 },
    ],
    weeklyActivity: [
        { x: "0-3h", y: 20 },
        { x: "3-6h", y: 35 },
        { x: "6-9h", y: 45 },
        { x: "9-12h", y: 60 },
        { x: "12-15h", y: 70 },
        { x: "15-18h", y: 50 },
        { x: "18-21h", y: 40 },
        { x: "21-24h", y: 30 },
    ],
    memberDistribution: [
        { name: "New Members", value: 25, fill: "var(--color-NewMembers)" },
        { name: "Old Members", value: 600, fill: "var(--color-OldMembers)" },
        { name: "Inactive", value: 75, fill: "var(--color-Inactive)" },
    ],
};

const timeRanges = {
  "24h": { label: "24h", data: last24HoursData, growthLabel: "Today's Message Growth" },
  "7d": { label: "7d", data: last7DaysData, growthLabel: "Last 7 Days Message Growth" },
  "30d": { label: "30d", data: last30DaysData, growthLabel: "Last 30 Days Message Growth" },
  "all": { label: "All Time", data: allTimeData, growthLabel: "Monthly Message Growth" },
};

type TimeRangeKey = keyof typeof timeRanges;

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState<TimeRangeKey>("all");

  const { data, growthLabel } = timeRanges[timeRange];

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-end space-x-2">
        {(Object.keys(timeRanges) as TimeRangeKey[]).map((key) => (
          <Button
            key={key}
            variant={timeRange === key ? "default" : "outline"}
            onClick={() => setTimeRange(key)}
            className="transition-all duration-200"
          >
            {timeRanges[key].label}
          </Button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Members</CardTitle>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg">
              <Users className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.totalMembers}</div>
            <p className="text-xs text-muted-foreground"></p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Online Now</CardTitle>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg">
              <Users className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.onlineNow}</div>
            <p className="text-xs text-muted-foreground"></p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Messages Sent</CardTitle>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg">
              <MessageSquare className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{data.messagesSent.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground"></p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Members</CardTitle>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg">
              <UserPlus className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{data.newMembers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground"></p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
        <Card className="col-span-1 lg:col-span-4 bg-card/50 backdrop-blur-sm h-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <MessageCircle className="h-5 w-5 text-primary" />
                    {growthLabel}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <ServerGrowthChart 
                    data={data.serverGrowth} 
                    dataKey="x"
                />
            </CardContent>
        </Card>
        <div className="col-span-1 lg:col-span-3">
          <MemberDistributionChart data={data.memberDistribution} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
         <Card className="col-span-1 lg:col-span-4 bg-card/50 backdrop-blur-sm h-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BarChartIcon className="h-5 w-5 text-primary" />
                    Weekly Activity
                </CardTitle>
            </CardHeader>
            <CardContent>
                <ChannelActivityChart 
                    data={data.weeklyActivity}
                    dataKey="x"
                />
            </CardContent>
        </Card>
        <div className="col-span-1 lg:col-span-3">
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}
