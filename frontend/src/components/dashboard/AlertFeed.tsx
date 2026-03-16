"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  MoreVertical,
  ExternalLink,
  ShieldAlert,
  Terminal,
  Clock,
  MapPin,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SecurityEvent } from "@/types";

const severityColors: Record<string, string> = {
  CRITICAL: "bg-destructive/10 text-destructive border-destructive/50",
  HIGH: "bg-orange-500/10 text-orange-500 border-orange-500/50",
  MEDIUM: "bg-amber-500/10 text-amber-500 border-amber-500/50",
  LOW: "bg-primary/10 text-primary border-primary/50",
};

export function AlertFeed({ events }: { events: SecurityEvent[] }) {
  return (
    <div className="flex flex-col h-full bg-card/30 backdrop-blur-sm shadow-sm rounded-xl overflow-hidden border-none">
      <div className="flex items-center justify-between p-5 border-b border-white/5">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-primary" />
          <h2 className="text-sm font-bold uppercase tracking-widest text-foreground/80">
            Live Threat Detection Feed
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">LIVE</span>
          </div>
          <Button variant="ghost" size="sm" className="h-8 text-[10px] uppercase font-bold text-muted-foreground hover:bg-white/5">
            Export JSON
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <Table>
          <TableHeader className="bg-transparent sticky top-0 z-10 backdrop-blur-md">
            <TableRow className="border-b border-white/5 hover:bg-transparent">
              <TableHead className="w-[100px] text-[10px] uppercase font-bold text-muted-foreground/60 py-4">ID</TableHead>
              <TableHead className="text-[10px] uppercase font-bold text-muted-foreground/60">Severity</TableHead>
              <TableHead className="text-[10px] uppercase font-bold text-muted-foreground/60">Source IP</TableHead>
              <TableHead className="text-[10px] uppercase font-bold text-muted-foreground/60">Attack Type</TableHead>
              <TableHead className="text-[10px] uppercase font-bold text-muted-foreground/60">Timestamp</TableHead>
              <TableHead className="text-right text-[10px] uppercase font-bold text-muted-foreground/60 pr-6">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <AnimatePresence initial={false}>
              {events.map((event) => (
                <motion.tr
                  key={event.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "group border-b border-white/[0.03] last:border-0 hover:bg-white/[0.02] transition-colors relative",
                    event.severity === "CRITICAL" && "bg-destructive/[0.02]"
                  )}
                >
                  <TableCell className="font-mono text-[11px] py-4 text-muted-foreground/80">{event.id}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn("text-[9px] font-extrabold border-none", severityColors[event.severity])}
                    >
                      {event.severity}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-[11px]">
                    <div className="flex items-center gap-1.5">
                      <span className="text-foreground/90">{event.src_ip}</span>
                      <MapPin className="w-3 h-3 text-muted-foreground/40" />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs font-semibold text-foreground/80">{event.attack_type}</span>
                      <span className="text-[9px] text-muted-foreground/50 uppercase font-mono tracking-tighter">{event.protocol}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground/60 font-mono">
                      <Clock className="w-3 h-3 opacity-50" />
                      {new Date(event.timestamp).toLocaleTimeString()}
                    </div>
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-primary/20 hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </motion.tr>
              ))}
            </AnimatePresence>
          </TableBody>
        </Table>
      </ScrollArea>
    </div>
  );
}
