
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
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { X, ChevronsUpDown } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";


interface EditCommandDialogProps {
  commandTitle: string;
  isOpen: boolean;
  onClose: () => void;
}

// Mock data for dropdowns
const allRoles = ["Admin", "Moderator", "Member", "VIP", "Bot", "Server Booster"];
const allChannels = ["#general", "#announcements", "#gaming", "#support", "#memes", "#music"];


const MultiSelect = ({
    options,
    selected,
    onChange,
    placeholder,
  }: {
    options: string[];
    selected: string[];
    onChange: (selected: string[]) => void;
    placeholder: string;
  }) => {
    const [open, setOpen] = useState(false);
  
    const handleSelect = (value: string) => {
      if (!selected.includes(value)) {
        onChange([...selected, value]);
      }
      setOpen(false);
    };
  
    const handleRemove = (value: string) => {
      onChange(selected.filter((item) => item !== value));
    };
  
    const filteredOptions = options.filter(option => !selected.includes(option));
  
    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <div className="flex flex-wrap items-center gap-2 rounded-md border border-input bg-background p-2 mt-1 min-h-[40px] cursor-pointer">
            {selected.map((item) => (
              <Badge key={item} variant="secondary" className="flex items-center gap-1">
                {item}
                <button onClick={(e) => { e.stopPropagation(); handleRemove(item); }} className="rounded-full hover:bg-muted-foreground/20">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
            <div className="flex-1 text-sm text-muted-foreground">{selected.length === 0 ? placeholder : ''}</div>
            <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" />
          </div>
        </PopoverTrigger>
        <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
          <Command>
            <CommandInput placeholder="Search..." />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup>
                {filteredOptions.map((option) => (
                  <CommandItem
                    key={option}
                    onSelect={() => handleSelect(option)}
                  >
                    {option}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    );
  };


export function EditCommandDialog({ commandTitle, isOpen, onClose }: EditCommandDialogProps) {
  const [aliases, setAliases] = useState<string[]>([]);
  const [aliasInput, setAliasInput] = useState("");
  const [enabledRoles, setEnabledRoles] = useState<string[]>([]);
  const [disabledRoles, setDisabledRoles] = useState<string[]>([]);
  const [enabledChannels, setEnabledChannels] = useState<string[]>([]);
  const [disabledChannels, setDisabledChannels] = useState<string[]>([]);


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
      <DialogContent className="sm:max-w-[600px] bg-card/80 backdrop-blur-sm grid grid-rows-[auto_1fr_auto] max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>Edit Command: {commandTitle}</DialogTitle>
          <DialogDescription>
            Configure permissions and settings for this command.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="pr-6">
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
                        className="flex-1 h-auto p-0 bg-transparent border-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 text-base md:text-sm"
                    />
                    </div>
                </div>
                <div className="col-span-2 md:col-span-1">
                    <Label htmlFor="enabled-roles">ENABLED ROLES</Label>
                    <MultiSelect
                        options={allRoles}
                        selected={enabledRoles}
                        onChange={setEnabledRoles}
                        placeholder="Select roles"
                    />
                </div>
                <div className="col-span-2 md:col-span-1">
                    <Label htmlFor="disabled-roles">DISABLED ROLES</Label>
                    <MultiSelect
                        options={allRoles}
                        selected={disabledRoles}
                        onChange={setDisabledRoles}
                        placeholder="Select roles"
                    />
                </div>
                <div className="col-span-2 md:col-span-1">
                    <Label htmlFor="enabled-channels">ENABLED CHANNELS</Label>
                    <MultiSelect
                        options={allChannels}
                        selected={enabledChannels}
                        onChange={setEnabledChannels}
                        placeholder="Select channels"
                    />
                </div>
                <div className="col-span-2 md:col-span-1">
                    <Label htmlFor="disabled-channels">DISABLED CHANNELS</Label>
                    <MultiSelect
                        options={allChannels}
                        selected={disabledChannels}
                        onChange={setDisabledChannels}
                        placeholder="Select channels"
                    />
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
        </ScrollArea>
        <DialogFooter className="pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" onClick={onClose}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
