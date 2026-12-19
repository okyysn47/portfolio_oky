import type { Metadata } from "next";
import { DonasiDemo } from "@/components/donasi-demo";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Live Demo — SI-MAKMUR Masjid Raya An-Nur",
  description: `Interactive Live Demo Sistem Informasi Manajemen Layanan dan Donasi Masjid oleh ${profile.name}.`,
};

export default function DonasiDemoPage() {
  return <DonasiDemo />;
}
