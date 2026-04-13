import { NextResponse } from "next/server";
import { mockReadings } from "@/lib/mockData";

export async function GET() {
  return NextResponse.json(mockReadings);
}
