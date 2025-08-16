import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Users, Signal, MessageSquare, List, Dot } from "lucide-react";
import { ServerGrowthChart } from "@/components/server-growth-chart";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">
            Welcome Back, Admin!
          </h2>
          <p className="text-muted-foreground">
            Here's a summary of your server's activity.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" className="bg-card">
            <Signal className="mr-2 h-4 w-4" /> 2 Online
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card className="relative transition-transform duration-300 ease-in-out hover:scale-[1.02] hover:z-10">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Members</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12,409</div>
                <p className="text-xs text-muted-foreground">
                  +1.5% from last month
                </p>
              </CardContent>
            </Card>
            <Card className="relative transition-transform duration-300 ease-in-out hover:scale-[1.02] hover:z-10">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Online Now</CardTitle>
                <Signal className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3,012</div>
                <p className="text-xs text-muted-foreground">
                  +201 since last hour
                </p>
              </CardContent>
            </Card>
          </div>
          <ServerGrowthChart />
        </div>
        <div className="space-y-4">
          <Card className="relative h-fit transition-transform duration-300 ease-in-out hover:scale-[1.02] hover:z-10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Messages Sent
              </CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8,345</div>
              <p className="text-xs text-muted-foreground">
                +12% from yesterday
              </p>
            </CardContent>
          </Card>
          <Card className="relative transition-transform duration-300 ease-in-out hover:scale-[1.02] hover:z-10">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                89 messages in the last 24 hours.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4 p-2 rounded-md transition-transform duration-300 ease-in-out hover:scale-105">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <div className="text-sm">
                  <p className="font-medium">#general</p>
                  <p className="text-muted-foreground">New message from @user1</p>
                </div>
                <time className="ml-auto text-xs text-muted-foreground">
                  5m ago
                </time>
              </div>
              <div className="flex items-center gap-4 p-2 rounded-md transition-transform duration-300 ease-in-out hover:scale-105">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <div className="text-sm">
                  <p className="font-medium">#gaming</p>
                  <p className="text-muted-foreground">New message from @user2</p>
                </div>
                <time className="ml-auto text-xs text-muted-foreground">
                  12m ago
                </time>
              </div>
              <div className="flex items-center gap-4 p-2 rounded-md transition-transform duration-300 ease-in-out hover:scale-105">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <div className="text-sm">
                  <p className="font-medium">#music</p>
                  <p className="text-muted-foreground">New message from @user3</p>
                </div>
                <time className="ml-auto text-xs text-muted-foreground">
                  30m ago
                </time>
              </div>
              <div className="flex items-center gap-4 p-2 rounded-md transition-transform duration-300 ease-in-out hover:scale-105">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <div className="text-sm">
                  <p className="font-medium">#general</p>
                  <p className="text-muted-foreground">New message from @user4</p>
                </div>
                <time className="ml-auto text-xs text-muted-foreground">
                  1h ago
                </time>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
