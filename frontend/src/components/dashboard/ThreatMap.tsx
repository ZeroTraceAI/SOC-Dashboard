"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";


// Dynamically import Leaflet components to avoid SSR issues
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const MapContainer = dynamic<any>(() => import("react-leaflet").then((mod) => mod.MapContainer), { ssr: false });
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const TileLayer = dynamic<any>(() => import("react-leaflet").then((mod) => mod.TileLayer), { ssr: false });
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CircleMarker = dynamic<any>(() => import("react-leaflet").then((mod) => mod.CircleMarker), { ssr: false });
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Popup = dynamic<any>(() => import("react-leaflet").then((mod) => mod.Popup), { ssr: false });

const mockAttacks = [
  { id: 1, lat: 34.0522, lng: -118.2437, city: "Los Angeles", country: "USA", type: "DDoS", severity: "HIGH", score: 85 },
  { id: 2, lat: 39.9042, lng: 116.4074, city: "Beijing", country: "China", type: "Phishing", severity: "CRITICAL", score: 92 },
  { id: 3, lat: 51.5074, lng: -0.1278, city: "London", country: "UK", type: "SQL Injection", severity: "MEDIUM", score: 65 },
  { id: 4, lat: -33.8688, lng: 151.2093, city: "Sydney", country: "Australia", type: "Brute Force", severity: "LOW", score: 34 },
  { id: 5, lat: 55.7558, lng: 37.6173, city: "Moscow", country: "Russia", type: "Ransomware", severity: "CRITICAL", score: 98 },
  { id: 6, lat: 1.3521, lng: 103.8198, city: "Singapore", country: "Singapore", type: "Malware", severity: "HIGH", score: 78 },
];

export function ThreatMap() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsMounted(true), 0);
  }, []);

  if (!isMounted) return null;

  return (
    <Card className="glass border-border/40 overflow-hidden h-[600px] flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between pb-2 bg-background/40 backdrop-blur-sm z-10">
        <div>
          <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
            Live Geolocation Threat Heatmap
          </CardTitle>
          <p className="text-[10px] text-muted-foreground mt-0.5">Real-time attack origin visualization</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/50 text-[10px]">
            ACTIVE ATTACKS: 124
          </Badge>
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/50 text-[10px]">
            GLOBAL MONITORING: ON
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-0 relative">
        <MapContainer
          center={[20, 0]}
          zoom={2}
          style={{ height: "100%", width: "100%", background: "#0A0F1E" }}
          zoomControl={false}
          attributionControl={false}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          {mockAttacks.map((attack) => (
            <CircleMarker
              key={attack.id}
              center={[attack.lat, attack.lng]}
              radius={attack.severity === "CRITICAL" ? 12 : 8}
              pathOptions={{
                fillColor: attack.severity === "CRITICAL" ? "#FF3B30" : "#FFB800",
                color: attack.severity === "CRITICAL" ? "#FF3B30" : "#FFB800",
                weight: 1,
                opacity: 0.8,
                fillOpacity: 0.4,
              }}
              className="animate-pulse"
            >
              <Popup className="cyber-popup">
                <div className="bg-background text-foreground p-3 border border-border/40 rounded-lg shadow-xl min-w-[200px]">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-bold uppercase text-muted-foreground">{attack.country}</span>
                    <Badge variant="outline" className={attack.severity === "CRITICAL" ? "text-destructive border-destructive/50" : "text-amber-500 border-amber-500/50"}>
                      {attack.severity}
                    </Badge>
                  </div>
                  <h3 className="text-sm font-bold mb-1">{attack.type}</h3>
                  <div className="space-y-1 text-[11px] font-mono">
                    <p className="flex justify-between"><span>Origin:</span> <span className="text-primary">{attack.city}</span></p>
                    <p className="flex justify-between"><span>Threat Score:</span> <span className="text-destructive font-bold">{attack.score}</span></p>
                    <p className="flex justify-between"><span>Timestamp:</span> <span className="text-muted-foreground">NOW</span></p>
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>

        {/* Top 10 Side Panel Overlay */}
        <div className="absolute top-4 right-4 w-64 bg-background/80 backdrop-blur-md border border-border/40 rounded-lg p-4 z-[1000] hidden lg:block">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3">Top Attack Sources</h3>
          <div className="space-y-3">
            {[
              { country: "Russia", count: 1245, trend: "up" },
              { country: "China", count: 982, trend: "up" },
              { country: "USA", count: 654, trend: "down" },
              { country: "Brazil", count: 432, trend: "stable" },
              { country: "India", count: 321, trend: "up" },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-muted-foreground w-4">{i + 1}.</span>
                  <span className="text-xs font-medium">{item.country}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-bold text-primary">{item.count}</span>
                  <div className={`w-1 h-1 rounded-full ${item.trend === 'up' ? 'bg-destructive' : item.trend === 'down' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                </div>
              </div>
            ))}
          </div>
          <Button variant="ghost" size="sm" className="w-full mt-4 text-[10px] uppercase font-bold tracking-tighter border border-border/20">
            View Full Analysis
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
