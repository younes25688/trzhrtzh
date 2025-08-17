
"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

interface EditCommandDialogProps {
  commandTitle: string;
  isOpen: boolean;
  onClose: () => void;
}

// Mock data for dropdowns
const roles = ["Admin", "Moderator", "Member", "VIP"];
const channels = ["#general", "#announcements", "#gaming", "#support"];

export function EditCommandDialog({ commandTitle, isOpen, onClose }: EditCommandDialogProps) {
  const [aliases, setAliases] = useState<string[]>([]);
  const [aliasInput, setAliasInput] = useState("");

  const handleAliasKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const newAlias = aliasInput.trim();
      if (newAlias && !aliases.includes(newAlias)) {
        setAliases([...aliases, newAlias]);
      }
      setAliasInput("");
    }
  };

  const removeAlias = (aliasToRemove: string) => {
    setAliases(aliases.filter(alias => alias !== aliasToRemove));
  };


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] bg-card/80 backdrop-blur-sm">
        <DialogHeader>
          <DialogTitle>Edit Command: {commandTitle}</DialogTitle>
          <DialogDescription>
            Configure permissions and settings for this command.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div>
            <h3 className="text-lg font-semibold mb-4">Aliases and Permissions</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label htmlFor="aliases">ALIASES</Label>
                 <div className="flex flex-wrap items-center gap-2 rounded-md border border-input bg-background p-2 mt-1">
                  {aliases.map(alias => (
                    <Badge key={alias} variant="secondary" className="flex items-center gap-1">
                      {alias}
                      <button onClick={() => removeAlias(alias)} className="rounded-full hover:bg-muted-foreground/20">
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                  <Input
                    id="aliases"
                    placeholder="Add an alias..."
                    value={aliasInput}
                    onChange={(e) => setAliasInput(e.target.value)}
                    onKeyDown={handleAliasKeyDown}
                    className="flex-1 h-auto p-0 bg-transparent border-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="enabled-roles">ENABLED ROLES</Label>
                <Select>
                  <SelectTrigger id="enabled-roles" className="mt-1">
                    <SelectValue placeholder="Select roles" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map(role => <SelectItem key={role} value={role}>{role}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="disabled-roles">DISABLED ROLES</Label>
                 <Select>
                  <SelectTrigger id="disabled-roles" className="mt-1">
                    <SelectValue placeholder="Select roles" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map(role => <SelectItem key={role} value={role}>{role}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
               <div>
                <Label htmlFor="enabled-channels">ENABLED CHANNELS</Label>
                 <Select>
                  <SelectTrigger id="enabled-channels" className="mt-1">
                    <SelectValue placeholder="Select channels" />
                  </SelectTrigger>
                  <SelectContent>
                    {channels.map(channel => <SelectItem key={channel} value={channel}>{channel}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="disabled-channels">DISABLED CHANNELS</Label>
                 <Select>
                  <SelectTrigger id="disabled-channels" className="mt-1">
                    <SelectValue placeholder="Select channels" />
                  </SelectTrigger>
                  <SelectContent>
                    {channels.map(channel => <SelectItem key={channel} value={channel}>{channel}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          
          <Separator />
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Auto-Deletion Settings</h3>
            <div className="space-y-4">
                <div className="flex items-center justify-between p-2 rounded-md bg-background/50">
                    <Label htmlFor="auto-delete-reply" className="flex-1">Auto-Delete with message deletion</Label>
                    <Switch id="auto-delete-reply" />
                </div>
                <div className="flex items-center justify-between p-2 rounded-md bg-background/50">
                    <Label htmlFor="auto-delete-invocation" className="flex-1">Auto-delete command invocation message</Label>
                    <Switch id="auto-delete-invocation" />
                </div>
                <div className="flex items-center justify-between p-2 rounded-md bg-background/50">
                    <Label htmlFor="auto-delete-bot-reply" className="flex-1">Auto-delete bot's reply message after 5 seconds</Label>
                    <Switch id="auto-delete-bot-reply" />
                </div>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" onClick={onClose}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
