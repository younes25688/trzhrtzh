
"use client";

import { useState } from "react";
import { MoveRight, UserCircle, User, Image, Server, Gift, Vote, ThumbsUp, Wrench, Check, CircleDollarSign, Dice5, Link as LinkIcon, Signal, Users as UsersIcon, Award, Pencil } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { EditCommandDialog } from "@/components/edit-command-dialog";

const utilityCommands = [
  {
    icon: <MoveRight className="h-6 w-6" />,
    title: "/moveme",
    description: "Moves you to a different voice channel.",
    tags: ["utility"],
  },
  {
    icon: <UserCircle className="h-6 w-6" />,
    title: "/profile",
    description: "Lets you view your own or someone else's customizable global profile card.",
    tags: ["utility"],
  },
  {
    icon: <User className="h-6 w-6" />,
    title: "/user",
    description: "Displays information about yourself or another user, such as their ID and join date.",
    tags: ["utility"],
  },
  {
    icon: <Image className="h-6 w-6" />,
    title: "/avatar",
    description: "Used to get a user's avatar.",
    tags: ["utility"],
  },
  {
    icon: <Server className="h-6 w-6" />,
    title: "/server",
    description: "Shows information and details about the current server.",
    tags: ["utility"],
  },
  {
    icon: <Gift className="h-6 w-6" />,
    title: "/daily",
    description: "Get the link for the daily reward and find out when you can claim it again.",
    tags: ["fun"],
  },
  {
    icon: <Vote className="h-6 w-6" />,
    title: "/vote",
    description: "Get the voting link and see when you are able to vote again.",
    tags: ["fun"],
  },
  {
    icon: <ThumbsUp className="h-6 w-6" />,
    title: "/rep",
    description: "Awards a reputation point to someone. It can only be used once every 24 hours.",
    tags: ["fun"],
  },
  {
    icon: <CircleDollarSign className="h-6 w-6" />,
    title: "/credits",
    description: "Displays your balance or the balance of another user.",
    tags: ["utility"],
  },
  {
    icon: <Dice5 className="h-6 w-6" />,
    title: "/roll",
    description: "Rolls dice for a random result.",
    tags: ["fun"],
  },
  {
    icon: <LinkIcon className="h-6 w-6" />,
    title: "/short",
    description: "Creates a shortened version of a URL.",
    tags: ["utility"],
  },
  {
    icon: <Signal className="h-6 w-6" />,
    title: "/ping",
    description: "Measures the bot's latency.",
    tags: ["utility"],
  },
  {
    icon: <UsersIcon className="h-6 w-6" />,
    title: "/roles",
    description: "Retrieves a list of server roles along with their member counts.",
    tags: ["utility"],
  },
  {
    icon: <Award className="h-6 w-6" />,
    title: "/points",
    description: "Server-specific points that can be awarded by moderators.",
    tags: ["fun"],
  },
];


export default function UtilityPage() {
  const [enabledCommands, setEnabledCommands] = useState<Record<string, boolean>>({});
  const [editingCommand, setEditingCommand] = useState<string | null>(null);

  const handleSwitchChange = (commandTitle: string, checked: boolean) => {
    setEnabledCommands(prev => ({ ...prev, [commandTitle]: checked }));
  };

  const openDialog = (commandTitle: string) => {
    setEditingCommand(commandTitle);
  };

  const closeDialog = () => {
    setEditingCommand(null);
  };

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
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {utilityCommands.map((command) => (
          <Card key={command.title} className="bg-card/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg">
                    {command.icon}
                </div>
                <CardTitle className="text-lg font-semibold tracking-tight">{command.title}</CardTitle>
              </div>
              <div className="flex items-center gap-2">
                {enabledCommands[command.title] && (
                    <Button variant="outline" size="sm" onClick={() => openDialog(command.title)}>
                        Edit
                    </Button>
                )}
                <Switch
                    aria-label={`Toggle ${command.title}`}
                    onCheckedChange={(checked) => handleSwitchChange(command.title, checked)}
                />
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>{command.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
      {editingCommand && (
        <EditCommandDialog
          commandTitle={editingCommand}
          isOpen={!!editingCommand}
          onClose={closeDialog}
        />
      )}
    </div>
  );
}
