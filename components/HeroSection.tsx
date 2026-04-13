"use client";

import { motion } from "framer-motion";
import { Sprout, Waves } from "lucide-react";
import { MoistureHeroGraphic } from "@/components/MoistureHeroGraphic";

export function HeroSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="card-glass grid gap-8 p-6 md:grid-cols-2 md:p-10"
    >
      <div className="space-y-5">
        <p className="inline-flex items-center gap-2 rounded-full bg-leaf-100 px-4 py-1 text-sm font-semibold text-leaf-700">
          <Sprout className="h-4 w-4" /> IoT Soil Intelligence
        </p>
        <h1 className="text-3xl font-black leading-tight text-slate-800 md:text-5xl">
          Dashboard Monitoring Kelembaban Tanah
        </h1>
        <p className="max-w-xl text-base text-slate-600 md:text-lg">
          Pantau kesehatan tanah secara real-time dengan visual modern, animasi halus, dan insight cepat untuk keputusan penyiraman.
        </p>
        <div className="inline-flex items-center gap-2 rounded-2xl bg-white/80 px-4 py-2 text-sm text-slate-600 shadow-sm">
          <Waves className="h-4 w-4 text-sky-400" />
          Santai, rapi, dan siap dipakai untuk demo kampus atau prototipe profesional.
        </div>
      </div>
      <div className="flex items-center justify-center">
        <MoistureHeroGraphic />
      </div>
    </motion.section>
  );
}
