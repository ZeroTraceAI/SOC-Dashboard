"use client";

import { useState, useEffect } from "react";
import { Shield, Eye, Bell, Settings, HelpCircle, Moon, Sun } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Header() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date, timezone?: string) => {
    return date.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZone: timezone,
    });
  };

  return (
    <header className="h-16 border-b border-white/5 bg-background/60 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <div className="relative group">
          <div className="absolute -inset-1 bg-primary/20 rounded-full blur group-hover:bg-primary/40 transition duration-500 animate-pulse-glow"></div>
          <div className="relative flex items-center gap-2 bg-background/80 px-3 py-1 rounded-full border border-primary/20">
            <Shield className="w-5 h-5 text-primary" />
            <span className="font-bold text-lg tracking-tight text-foreground">
              VIGILANCE
            </span>
          </div>
        </div>
        <div className="h-6 w-[1px] bg-white/10 mx-2" />
        <div className="flex flex-col text-[10px] font-mono text-muted-foreground">
          <span>LOCAL: {formatTime(time)}</span>
          <span>UTC: {formatTime(time, "UTC")}</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Global Threat Level:</span>
          <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/50 animate-pulse py-0.5 px-2">
            CRITICAL
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-background animate-bounce" />
          </Button>
          <Button variant="ghost" size="icon">
            <Settings className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <HelpCircle className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Sun className="w-5 h-5" />
          </Button>
        </div>

        <DropdownMenu>
            <DropdownMenuTrigger>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0">
              <Avatar className="h-9 w-9">
                <AvatarImage src="https://github.com/shadcn.png" alt="@analyst" />
                <AvatarFallback>SOC</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">Senior Analyst</p>
                <p className="text-xs leading-none text-muted-foreground">analyst.01@cvs.security</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
