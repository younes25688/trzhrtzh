
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
  } from "@/components/ui/card";
import { MessageSquare, Settings, UserPlus } from "lucide-react";
  
export function RecentActivity() {
    return (
        <Card className="bg-card/50 backdrop-blur-sm h-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-primary" />
            Recent Activities
            </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-4 p-2 rounded-md transition-all duration-200 ease-in-out hover:scale-105 hover:shadow-lg hover:bg-card/70">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                <UserPlus className="h-4 w-4" />
            </div>
            <div className="text-sm">
              <p className="text-muted-foreground"><span className="font-bold text-foreground">New member</span> joined the server</p>
              <time className="text-xs text-muted-foreground/80">
                5m ago
              </time>
            </div>
          </div>
          <div className="flex items-start gap-4 p-2 rounded-md transition-all duration-200 ease-in-out hover:scale-105 hover:shadow-lg hover:bg-card/70">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                <Settings className="h-4 w-4" />
            </div>
            <div className="text-sm">
                <p className="text-muted-foreground">Created <span className="font-bold text-foreground">#suggestions</span> channel</p>
              <time className="ml-auto text-xs text-muted-foreground/80">
                1 hour ago
              </time>
            </div>
          </div>
        </CardContent>
      </Card>
    )
}
