import { SensorReading } from "@/types/sensor";

const now = new Date();

export const mockReadings: SensorReading[] = Array.from({ length: 30 }).map((_, idx) => {
  const d = new Date(now.getTime() - (29 - idx) * 60 * 1000);
  const humidity = 42 + Math.round(Math.sin(idx / 4) * 10 + (idx % 4));
  const adc = 2400 - humidity * 6 + (idx % 3) * 20;
  const status: SensorReading["status"] = humidity < 35 ? "KERING" : humidity <= 65 ? "LEMBAB" : "BASAH";

  return {
    waktu: d.toISOString().slice(0, 19).replace("T", " "),
    adc,
    kelembaban: Math.max(20, Math.min(85, humidity)),
    status
  };
});
