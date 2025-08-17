
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Users, MessageSquare, UserPlus } from "lucide-react";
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
  ],
  weeklyActivity: [
    { day: "Mon", messages: 80 },
    { day: "Tue", messages: 120 },
    { day: "Wed", messages: 160 },
    { day: "Thu", messages: 180 },
    { day: "Fri", messages: 160 },
    { day: "Sat", messages: 120 },
    { day: "Sun", messages: 80 },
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
        { month: "Week 1", members: 1100 },
        { month: "Week 2", members: 1500 },
        { month: "Week 3", members: 2200 },
        { month: "Week 4", members: 2600 },
    ],
    weeklyActivity: [
        { day: "Mon", messages: 70 },
        { day: "Tue", messages: 90 },
        { day: "Wed", messages: 130 },
        { day: "Thu", messages: 110 },
        { day: "Fri", messages: 150 },
        { day: "Sat", messages: 100 },
        { day: "Sun", messages: 60 },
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
        { day: "Sun", members: 50 },
        { day: "Mon", members: 80 },
        { day: "Tue", members: 120 },
        { day: "Wed", members: 100 },
        { day: "Thu", members: 150 },
        { day: "Fri", members: 200 },
        { day: "Sat", members: 180 },
    ],
    weeklyActivity: [
        { day: "Mon", messages: 60 },
        { day: "Tue", messages: 80 },
        { day: "Wed", messages: 110 },
        { day: "Thu", messages: 90 },
        { day: "Fri", messages: 130 },
        { day: "Sat", messages: 100 },
        { day: "Sun", messages: 50 },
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
        { hour: "12 AM", members: 10 },
        { hour: "3 AM", members: 15 },
        { hour: "6 AM", members: 20 },
        { hour: "9 AM", members: 25 },
        { hour: "12 PM", members: 30 },
        { hour: "3 PM", members: 35 },
        { hour: "6 PM", members: 40 },
        { hour: "9 PM", members: 38 },
    ],
    weeklyActivity: [
        { time: "0-3h", messages: 20 },
        { time: "3-6h", messages: 35 },
        { time: "6-9h", messages: 45 },
        { time: "9-12h", messages: 60 },
        { time: "12-15h", messages: 70 },
        { time: "15-18h", messages: 50 },
        { time: "18-21h", messages: 40 },
        { time: "21-24h", messages: 30 },
    ],
    memberDistribution: [
        { name: "New Members", value: 25, fill: "var(--color-NewMembers)" },
        { name: "Old Members", value: 600, fill: "var(--color-OldMembers)" },
        { name: "Inactive", value: 75, fill: "var(--color-Inactive)" },
    ],
};

const timeRanges = {
  "24h": { label: "24h", data: last24HoursData, growthLabel: "Today's Message Growth", growthKey: "hour", activityKey: "time" },
  "7d": { label: "7d", data: last7DaysData, growthLabel: "Last 7 Days Message Growth", growthKey: "day", activityKey: "day" },
  "30d": { label: "30d", data: last30DaysData, growthLabel: "Last 30 Days Message Growth", growthKey: "month", activityKey: "day" },
  "all": { label: "All Time", data: allTimeData, growthLabel: "Monthly Message Growth", growthKey: "month", activityKey: "day" },
};

type TimeRangeKey = keyof typeof timeRanges;

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState<TimeRangeKey>("all");

  const { data, growthLabel, growthKey, activityKey } = timeRanges[timeRange];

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
        <div className="col-span-1 lg:col-span-4">
          <ServerGrowthChart 
            data={data.serverGrowth} 
            title={growthLabel}
            dataKey={growthKey}
          />
        </div>
        <div className="col-span-1 lg:col-span-3">
          <MemberDistributionChart data={data.memberDistribution} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
        <div className="col-span-1 lg:col-span-4">
          <ChannelActivityChart 
            data={data.weeklyActivity}
            dataKey={activityKey}
          />
        </div>
        <div className="col-span-1 lg:col-span-3">
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}
