
"use client";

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

interface EditCommandDialogProps {
  commandTitle: string;
  isOpen: boolean;
  onClose: () => void;
}

// Mock data for dropdowns
const roles = ["Admin", "Moderator", "Member", "VIP"];
const channels = ["#general", "#announcements", "#gaming", "#support"];

export function EditCommandDialog({ commandTitle, isOpen, onClose }: EditCommandDialogProps) {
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
                <Input id="aliases" placeholder="e.g., p, profile-card" className="mt-1" />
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
