"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Moon, RefreshCw, Sun } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { KpiCards } from "@/components/KpiCards";
import { ChartsSection } from "@/components/ChartsSection";
import { DataTable } from "@/components/DataTable";
import { LoadingState } from "@/components/LoadingState";
import { ErrorState } from "@/components/ErrorState";
import { mockReadings } from "@/lib/mockData";
import { SensorReading } from "@/types/sensor";

const API_URL = process.env.NEXT_PUBLIC_SHEET_API_URL?.trim() || "/api/mock-sensor";

const insightText = (humidity: number) => {
  if (humidity < 35) return "Perlu penyiraman dalam waktu dekat.";
  if (humidity <= 65) return "Tanah dalam kondisi cukup lembab.";
  return "Kondisi tanah optimal untuk mempertahankan kelembapan.";
};

export default function DashboardPage() {
  const [data, setData] = useState<SensorReading[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastSync, setLastSync] = useState<Date | null>(null);
  const [dark, setDark] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const res = await fetch(API_URL, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as SensorReading[];
      if (!Array.isArray(json) || json.length === 0) {
        setData(mockReadings);
      } else {
        setData(json);
      }
      setError(null);
      setLastSync(new Date());
    } catch (err) {
      setData(mockReadings);
      setError(`Gagal mengambil data endpoint (${API_URL}). Menampilkan data mock sebagai fallback.`);
      setLastSync(new Date());
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
    const id = setInterval(loadData, 30_000);
    return () => clearInterval(id);
  }, [loadData]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const latest = useMemo(() => data[data.length - 1] ?? null, [data]);
  const progress = latest?.kelembaban ?? 0;

  return (
    <main className="min-h-screen px-4 py-8 md:px-8 xl:px-12">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs text-slate-600 shadow-sm">
            <RefreshCw className="h-3.5 w-3.5 text-leaf-700" />
            Last sync: {lastSync ? lastSync.toLocaleTimeString("id-ID") : "-"}
          </div>
          <button
            className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm shadow-sm hover:bg-white"
            onClick={() => setDark((v) => !v)}
            type="button"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />} {dark ? "Light" : "Dark"} Mode
          </button>
        </div>

        <HeroSection />

        {loading ? (
          <LoadingState />
        ) : (
          <>
            {error && <ErrorState message={error} />}
            <KpiCards latest={latest} />

            {latest && (
              <motion.section
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="card-glass flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="text-sm text-slate-500">Insight Kelembaban</p>
                  <p className="text-lg font-semibold text-slate-800">{insightText(latest.kelembaban)}</p>
                </div>
                <div className="h-4 w-full overflow-hidden rounded-full bg-slate-200 md:w-72">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-leaf-500"
                  />
                </div>
              </motion.section>
            )}

            {data.length > 0 ? (
              <>
                <ChartsSection data={data} />
                <DataTable data={data} />
              </>
            ) : (
              <div className="card-glass p-8 text-center text-slate-500">Belum ada data sensor yang masuk.</div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
