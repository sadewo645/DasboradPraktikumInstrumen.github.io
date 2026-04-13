"use client";

import { motion } from "framer-motion";
import { Activity, CalendarClock, Gauge, Waves } from "lucide-react";
import { SensorReading } from "@/types/sensor";
import { formatAdc, formatDateTime, formatPercent } from "@/lib/format";
import { StatusBadge } from "@/components/StatusBadge";

export function KpiCards({ latest }: { latest: SensorReading | null }) {
  const cards = [
    {
      title: "Kelembaban Terakhir",
      value: latest ? formatPercent(latest.kelembaban) : "-",
      icon: <Waves className="h-5 w-5 text-sky-500" />
    },
    {
      title: "Nilai ADC",
      value: latest ? formatAdc(latest.adc) : "-",
      icon: <Gauge className="h-5 w-5 text-soil-500" />
    },
    {
      title: "Status Tanah",
      value: latest ? <StatusBadge status={latest.status} /> : "-",
      icon: <Activity className="h-5 w-5 text-leaf-500" />
    },
    {
      title: "Update Terakhir",
      value: latest ? formatDateTime(latest.waktu) : "-",
      icon: <CalendarClock className="h-5 w-5 text-amber-500" />
    }
  ];

  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: index * 0.05 }}
          whileHover={{ y: -4, scale: 1.01 }}
          className="card-glass min-h-32 p-5"
        >
          <div className="mb-3 inline-flex rounded-xl bg-white p-2 shadow">{card.icon}</div>
          <p className="text-sm text-slate-500">{card.title}</p>
          <div className="mt-1 text-lg font-bold text-slate-800">{card.value}</div>
        </motion.div>
      ))}
    </section>
  );
}
