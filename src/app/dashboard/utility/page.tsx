
"use client";

import { Annoyed, Bot, Check, Shield, CircleSlash, Mic, Volume2, UserCog, Clock, KeyRound, Wrench, Languages, MessageSquare, Repeat } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

const utilityCommands = [
  {
    icon: <Bot className="h-6 w-6" />,
    title: "Auto Role",
    description: "Automatically assign roles to new members",
    tags: ["moderation", "utility"],
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Auto Moderation",
    description: "Automatically moderate messages and users",
    tags: ["moderation", "utility"],
  },
  {
    icon: <Volume2 className="h-6 w-6" />,
    title: "Music",
    description: "Play music in voice channels",
    tags: ["music", "fun"],
  },
  {
    icon: <Mic className="h-6 w-6" />,
    title: "Voice Control",
    description: "Control voice channels and users",
    tags: ["utility"],
  },
  {
    icon: <Languages className="h-6 w-6" />,
    title: "Translate",
    description: "Translate messages to different languages",
    tags: ["utility"],
  },
  {
    icon: <MessageSquare className="h-6 w-6" />,
    title: "Custom Commands",
    description: "Create your own custom commands",
    tags: ["utility"],
  },
   {
    icon: <Repeat className="h-6 w-6" />,
    title: "Auto Responder",
    description: "Automatically respond to messages",
    tags: ["utility"],
  },
  {
    icon: <Clock className="h-6 w-6" />,
    title: "Temporary Channels",
    description: "Create temporary voice channels",
    tags: ["utility"],
  },
  {
    icon: <UserCog className="h-6 w-6" />,
    title: "Reaction Roles",
    description: "Let users assign themselves roles with reactions",
    tags: ["utility"],
  },
  {
    icon: <CircleSlash className="h-6 w-6" />,
    title: "Anti-Spam",
    description: "Prevent spam and unwanted messages",
    tags: ["moderation"],
  },
  {
    icon: <KeyRound className="h-6 w-6" />,
    title: "Verification",
    description: "Verify new members before they can chat",
    tags: ["moderation"],
  },
  {
    icon: <Annoyed className="h-6 w-6" />,
    title: "Fun Commands",
    description: "A collection of fun and entertaining commands",
    tags: ["fun"],
  },
];


export default function UtilityPage() {
  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Wrench className="h-6 w-6" />
            Utility & Commands
          </h1>
          <p className="text-muted-foreground">
            Enable, disable, and configure bot commands.
          </p>
        </div>
         <Button>
          <Check className="mr-2 h-4 w-4" /> Save Changes
        </Button>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {utilityCommands.map((command) => (
          <Card key={command.title} className="bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg">
                    {command.icon}
                </div>
                <CardTitle className="text-lg font-semibold tracking-tight">{command.title}</CardTitle>
              </div>
              <Switch aria-label={`Toggle ${command.title}`} />
            </CardHeader>
            <CardContent>
              <CardDescription>{command.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
