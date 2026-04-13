export type SoilStatus = "KERING" | "LEMBAB" | "BASAH";

export interface SensorReading {
  waktu: string;
  adc: number;
  kelembaban: number;
  status: SoilStatus;
}
