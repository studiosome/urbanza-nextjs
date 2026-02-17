"use client";

import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

type Poi = {
  id: string;
  name: string;
  category: string;
  distanceM: number;
  liked?: "up" | "down" | null;
};

function formatDistance(m: number) {
  if (m < 1000) return `${Math.round(m)} m`;
  const km = Math.round((m / 1000) * 10) / 10;
  return `${km} km`;
}

export default function Home() {
  const [pois, setPois] = useState<Poi[]>([
    { id: "1", name: "Bar Centrale", category: "Caffè", distanceM: 180, liked: null },
    { id: "2", name: "Museo Civico", category: "Museo", distanceM: 1250, liked: "up" },
    { id: "3", name: "Parco della Villa", category: "Parco", distanceM: 620, liked: "down" },
  ]);

  const stats = useMemo(() => {
    const up = pois.filter(p => p.liked === "up").length;
    const down = pois.filter(p => p.liked === "down").length;
    return { total: pois.length, up, down };
  }, [pois]);

  useEffect(() => {
    // Aggancia Telegram WebApp (se presente) e “adatta” look&feel
    const tg = (window as any)?.Telegram?.WebApp;
    if (tg) {
      tg.ready();
      // facoltativo: tg.expand();
      // facoltativo: tg.setHeaderColor(tg.themeParams?.bg_color || "#ffffff");
    }
  }, []);

  return (
    <main className="min-h-screen px-4 pb-24 pt-4">
      {/* Top bar */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold leading-none">Nearby</h1>
          <p className="text-sm text-muted-foreground">POI intorno a te</p>
        </div>
        <Button variant="secondary" className="rounded-full">
          ⚙️
        </Button>
      </header>

      {/* Hero card (stile wallet balance) */}
      <Card className="mt-4 rounded-2xl">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-muted-foreground">Rilevati</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end justify-between">
            <div>
              <div className="text-4xl font-semibold tracking-tight">{stats.total}</div>
              <div className="mt-1 text-sm text-muted-foreground">
                👍 {stats.up} · 👎 {stats.down}
              </div>
            </div>
            <Badge className="rounded-full">Posizione attiva</Badge>
          </div>

          {/* Azioni rapide */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Button className="h-12 rounded-2xl">📍 Vicino a me</Button>
            <Button variant="secondary" className="h-12 rounded-2xl">🗺️ Mappa</Button>
            <Button variant="secondary" className="h-12 rounded-2xl">⭐ Preferiti</Button>
            <Button variant="secondary" className="h-12 rounded-2xl">🕘 Storico</Button>
          </div>
        </CardContent>
      </Card>

      {/* Lista “transazioni” */}
      <section className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold">Recenti</h2>
          <Button variant="ghost" className="rounded-full">Vedi tutti</Button>
        </div>

        <Card className="rounded-2xl">
          <CardContent className="p-0">
            {pois.map((p, idx) => (
              <div key={p.id}>
                <button
                  className="w-full px-4 py-3 text-left active:opacity-70"
                  onClick={() => {
                    // qui apri dettaglio POI (route /poi/[id] o modal)
                    console.log("open", p.id);
                  }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="truncate font-medium">{p.name}</div>
                      <div className="truncate text-sm text-muted-foreground">{p.category}</div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="rounded-full">
                        {formatDistance(p.distanceM)}
                      </Badge>
                      {p.liked === "up" && <span>👍</span>}
                      {p.liked === "down" && <span>👎</span>}
                    </div>
                  </div>
                </button>

                {idx !== pois.length - 1 && <Separator />}
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
