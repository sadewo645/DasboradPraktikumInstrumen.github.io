"use client";

import { motion } from "framer-motion";
import { SensorReading } from "@/types/sensor";
import { formatAdc, formatDateTime, formatPercent } from "@/lib/format";
import { StatusBadge } from "@/components/StatusBadge";

export function DataTable({ data }: { data: SensorReading[] }) {
  const rows = data.slice(-20).reverse();

  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card-glass overflow-hidden p-2 md:p-4">
      <h3 className="px-3 py-2 text-lg font-semibold">Riwayat Data Sensor</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-slate-500">
            <tr>
              <th className="px-3 py-3 font-medium">Waktu</th>
              <th className="px-3 py-3 font-medium">ADC</th>
              <th className="px-3 py-3 font-medium">Kelembaban</th>
              <th className="px-3 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={`${row.waktu}-${idx}`} className="border-t border-slate-100/80 hover:bg-white/70">
                <td className="px-3 py-3 whitespace-nowrap">{formatDateTime(row.waktu)}</td>
                <td className="px-3 py-3">{formatAdc(row.adc)}</td>
                <td className="px-3 py-3">{formatPercent(row.kelembaban)}</td>
                <td className="px-3 py-3">
                  <StatusBadge status={row.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.section>
  );
}
