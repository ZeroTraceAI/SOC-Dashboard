"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Map,
  BarChart3,
  AlertTriangle,
  BookOpen,
  Search,
  ShieldAlert,
  Plug,
  Settings,
  ClipboardList,
  BrainCircuit,
  Terminal,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const navItems = [
  { icon: LayoutDashboard, label: "Overview Dashboard", href: "/" },
  { icon: Map, label: "Live Threat Map", href: "/threat-map" },
  { icon: BarChart3, label: "Analytics & Statistics", href: "/analytics" },
  { icon: AlertTriangle, label: "Alert Center", href: "/alerts" },
  { icon: BookOpen, label: "Playbook Engine", href: "/playbooks" },
  { icon: Search, label: "Threat Hunting", href: "/hunting" },
  { icon: ShieldAlert, label: "Incident Management", href: "/incidents" },
  { icon: Plug, label: "Integrations Hub", href: "/integrations" },
  { icon: Settings, label: "Settings & Configuration", href: "/settings" },
  { icon: ClipboardList, label: "Compliance & Reports", href: "/compliance" },
  { icon: BrainCircuit, label: "AI Insights", href: "/ai-insights" },
  { icon: Terminal, label: "Log Explorer", href: "/logs" },
];

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "flex flex-col border-r border-white/5 bg-background/60 backdrop-blur-md transition-all duration-300 relative group",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex flex-col flex-1 p-2 gap-2 overflow-y-auto scrollbar-hide">
        {navItems.map((item) => (
          <Tooltip key={item.label}>
            <TooltipTrigger>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start gap-4 h-11 px-3 hover:bg-primary/5 hover:text-primary transition-all duration-200",
                  isCollapsed ? "justify-center" : ""
                )}
              >
                <item.icon className="w-4 h-4 min-w-[16px]" />
                {!isCollapsed && <span className="text-xs font-semibold">{item.label}</span>}
              </Button>
            </TooltipTrigger>
            {isCollapsed && (
              <TooltipContent side="right" className="bg-primary text-primary-foreground border-none font-bold">
                {item.label}
              </TooltipContent>
            )}
          </Tooltip>
        ))}
      </div>

      <div className="p-2 border-t border-white/5">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full h-8 flex items-center justify-center hover:bg-white/5 text-muted-foreground"
        >
          {isCollapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
        </Button>
      </div>
    </aside>
  );
}
