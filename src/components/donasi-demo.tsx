"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calculator,
  CalendarCheck,
  CheckCircle2,
  Coins,
  HeartHandshake,
  Home,
  Lock,
  ShieldCheck,
  Users,
} from "lucide-react";
import donasiHome from "@/assets/donasi-home.png";

type DemoTab = "beranda" | "zakat" | "donasi" | "rbac";
type ZakatType = "profesi" | "maal";
type RbacRole = "user" | "sekretaris" | "admin";

const zakatNishabTahunan = 81_000_000;
const zakatNishabBulanan = 6_750_000;

const donationPrograms = [
  { id: "infaq", name: "Infaq & Operasional Masjid Raya An-Nur", target: 50_000_000, raised: 36_450_000 },
  { id: "yatim", name: "Santunan Anak Yatim & Dhuafa Pekanbaru", target: 35_000_000, raised: 28_900_000 },
  { id: "qurban", name: "Tabungan & Pendaftaran Qurban", target: 75_000_000, raised: 51_200_000 },
];

const rbacMatrix: Record<
  RbacRole,
  {
    title: string;
    badge: string;
    summary: string;
    permissions: string[];
    sampleMetrics: { label: string; value: string }[];
  }
> = {
  user: {
    title: "Jemaah / User",
    badge: "Role: User",
    summary: "Akses layanan publik untuk berdonasi, menghitung zakat, booking fasilitas, dan memantau riwayat transaksi pribadi.",
    permissions: [
      "Donasi & Sedekah Online (integrasi payment gateway)",
      "Kalkulator Zakat Maal & Penghasilan",
      "Pengajuan Booking Fasilitas Masjid",
      "Pendaftaran Qurban & Riwayat Transaksi",
    ],
    sampleMetrics: [
      { label: "Total Donasi Saya", value: "Rp 1.250.000" },
      { label: "Booking Aktif", value: "1 Jadwal" },
      { label: "Status Akun", value: "Terverifikasi" },
    ],
  },
  sekretaris: {
    title: "Sekretaris Masjid",
    badge: "Role: Sekretaris",
    summary: "Mengelola administrasi operasional harian: verifikasi booking fasilitas, pencatatan kas masuk/keluar, dan agenda qurban.",
    permissions: [
      "Input & Rekap Kas Masuk / Kas Keluar",
      "Persetujuan Jadwal Booking Fasilitas",
      "Manajemen Data Pendaftar Qurban",
      "Publikasi Berita & Pengumuman Masjid",
    ],
    sampleMetrics: [
      { label: "Kas Masuk Bulan Ini", value: "Rp 42.800.000" },
      { label: "Booking Menunggu", value: "3 Pengajuan" },
      { label: "Peserta Qurban", value: "28 Orang" },
    ],
  },
  admin: {
    title: "Administrator Sistem",
    badge: "Role: Admin",
    summary: "Kontrol penuh atas seluruh modul sistem, data petugas, penggajian, hak akses RBAC, serta laporan monitoring.",
    permissions: [
      "Manajemen Pengguna & Hak Akses RBAC",
      "Pengelolaan Data Petugas & Penggajian",
      "Audit Laporan Zakat, Sedekah & Kas",
      "Monitoring Kesehatan & Log Sistem",
    ],
    sampleMetrics: [
      { label: "Total Petugas Aktif", value: "18 Petugas" },
      { label: "Total Transaksi", value: "1.420+" },
      { label: "Audit Sistem", value: "Normal (100%)" },
    ],
  },
};

function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function DonasiDemo() {
  const [tab, setTab] = useState<DemoTab>("beranda");

  // Zakat state
  const [zakatType, setZakatType] = useState<ZakatType>("profesi");
  const [incomeMonthly, setIncomeMonthly] = useState<number>(8_500_000);
  const [bonusMonthly, setBonusMonthly] = useState<number>(1_000_000);
  const [totalAssets, setTotalAssets] = useState<number>(95_000_000);
  const [shortTermDebt, setShortTermDebt] = useState<number>(5_000_000);

  const zakatResult = useMemo(() => {
    if (zakatType === "profesi") {
      const total = Math.max(0, incomeMonthly + bonusMonthly);
      const wajib = total >= zakatNishabBulanan;
      return {
        base: total,
        nishab: zakatNishabBulanan,
        wajib,
        zakatAmount: wajib ? Math.round(total * 0.025) : 0,
        periodLabel: "per bulan",
      };
    }
    const net = Math.max(0, totalAssets - shortTermDebt);
    const wajib = net >= zakatNishabTahunan;
    return {
      base: net,
      nishab: zakatNishabTahunan,
      wajib,
      zakatAmount: wajib ? Math.round(net * 0.025) : 0,
      periodLabel: "per tahun",
    };
  }, [zakatType, incomeMonthly, bonusMonthly, totalAssets, shortTermDebt]);

  // Donation simulation state
  const [selectedProgram, setSelectedProgram] = useState(donationPrograms[0].id);
  const [donationAmount, setDonationAmount] = useState<number>(100_000);
  const [donorName, setDonorName] = useState<string>("");
  const [donationSubmitted, setDonationSubmitted] = useState(false);

  // RBAC state
  const [rbacRole, setRbacRole] = useState<RbacRole>("user");

  const handleDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDonationSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 pt-24 pb-16 sm:px-8 sm:pt-28">
      {/* Top Demo Header Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:flex-row sm:items-center">
        <div className="space-y-1.5">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-[#D1D9B8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Projects</span>
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              Interactive Demo — SI-MAKMUR
            </h1>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-400">
              Live Preview
            </span>
          </div>
          <p className="text-xs text-zinc-400">
            Simulasi interaktif Sistem Informasi Manajemen Layanan &amp; Donasi
            Masjid Raya An-Nur Pekanbaru (Laravel · MySQL · RBAC).
          </p>
        </div>

        <a
          href="https://github.com/okyysn47/DonasiOnline"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#D1D9B8] transition-colors hover:border-[#3d8b6b] hover:bg-[#14382A]/60 sm:self-center"
        >
          <span>Source Code (GitHub)</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* App Shell Window */}
      <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#071f14] shadow-[0_30px_80px_rgba(0,0,0,0.75)]">
        {/* Simulated Browser / App Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#05160e] px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#a3e635] font-bold text-[#052e16]">
              M
            </span>
            <div className="leading-tight">
              <p className="text-[10px] tracking-wider text-zinc-400 uppercase">
                sistem informasi
              </p>
              <p className="text-sm font-bold text-white">
                makmur<span className="text-[#a3e635]">.</span>
              </p>
            </div>
          </div>

          <div className="grid w-full grid-cols-2 gap-1.5 sm:flex sm:w-auto sm:flex-wrap">
            {[
              { id: "beranda" as const, label: "Beranda", icon: Home },
              { id: "zakat" as const, label: "Kalkulator Zakat", icon: Calculator },
              { id: "donasi" as const, label: "Donasi Online", icon: HeartHandshake },
              { id: "rbac" as const, label: "Simulasi RBAC", icon: Lock },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-[#a3e635] text-[#052e16]"
                      : "border border-white/10 bg-white/[0.03] text-zinc-300 hover:bg-white/[0.08]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Simulated Ticker */}
        <div className="border-b border-white/10 bg-[#0d3b26] px-4 py-2 text-center text-[11px] text-emerald-100 sm:text-xs">
          Jadwal Sholat Wilayah Pekanbaru: Subuh <b>04:45</b> · Dzuhur{" "}
          <b>12:12</b> · Ashar <b>15:35</b> · Maghrib <b>18:20</b> · Isya{" "}
          <b>19:30</b> | Nishab Emas 85gr = <b>Rp 81.000.000</b>
        </div>

        {/* Tab Content */}
        <div className="p-5 sm:p-8">
          <AnimatePresence mode="wait">
            {tab === "beranda" && (
              <motion.div
                key="beranda"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-8"
              >
                <div className="grid items-center gap-6 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-6">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#a3e635]/30 bg-[#a3e635]/10 px-3 py-1 text-[11px] font-medium text-[#a3e635]">
                      <span>QS. Al-Baqarah: 261</span>
                    </div>
                    <h2 className="text-3xl leading-tight font-bold text-white sm:text-4xl">
                      Satu Klik,{" "}
                      <span className="text-[#a3e635]">Sejuta Pahala</span>
                    </h2>
                    <p className="text-sm leading-relaxed text-emerald-100/80">
                      Sistem Informasi Manajemen Layanan dan Donasi Masjid Raya
                      An-Nur Pekanbaru untuk memudahkan donasi online,
                      perhitungan zakat, booking fasilitas, pendaftaran qurban,
                      serta transparansi kas masjid.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setTab("donasi")}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#a3e635] px-5 py-2.5 text-xs font-bold text-[#052e16] transition-transform hover:scale-[1.02]"
                      >
                        <span>Mulai Sedekah</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setTab("zakat")}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 text-xs font-medium text-white hover:bg-white/10"
                      >
                        <span>Hitung Zakat</span>
                      </button>
                    </div>
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/15 bg-black lg:col-span-6">
                    <Image
                      src={donasiHome}
                      alt="Tampilan depan SI-MAKMUR"
                      fill
                      sizes="(max-width: 1024px) 100vw, 560px"
                      placeholder="blur"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                <div className="grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                  <div className="rounded-xl border border-white/10 bg-black/25 p-4">
                    <p className="text-2xl font-bold text-white">40K+</p>
                    <p className="mt-1 text-xs text-emerald-100/70">
                      Donatur yang telah bergabung
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/25 p-4">
                    <p className="text-2xl font-bold text-white">238+</p>
                    <p className="mt-1 text-xs text-emerald-100/70">
                      Program sosial terealisasi
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/25 p-4">
                    <p className="text-2xl font-bold text-white">3M+</p>
                    <p className="mt-1 text-xs text-emerald-100/70">
                      Dana umat tersalurkan
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {tab === "zakat" && (
              <motion.div
                key="zakat"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="mx-auto max-w-2xl space-y-6"
              >
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-white sm:text-3xl">
                    Kalkulator Zakat
                  </h2>
                  <p className="mt-1.5 text-xs text-emerald-100/75 sm:text-sm">
                    Hitung kewajiban zakat penghasilan maupun zakat maal sesuai
                    ketentuan nishab (85 gram emas).
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-black/30 p-1.5">
                  <button
                    type="button"
                    onClick={() => setZakatType("profesi")}
                    className={`cursor-pointer rounded-lg py-2 text-xs font-semibold transition-colors ${
                      zakatType === "profesi"
                        ? "bg-[#a3e635] text-[#052e16]"
                        : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    Zakat Penghasilan (Profesi)
                  </button>
                  <button
                    type="button"
                    onClick={() => setZakatType("maal")}
                    className={`cursor-pointer rounded-lg py-2 text-xs font-semibold transition-colors ${
                      zakatType === "maal"
                        ? "bg-[#a3e635] text-[#052e16]"
                        : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    Zakat Maal (Harta)
                  </button>
                </div>

                {zakatType === "profesi" ? (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="block text-xs text-emerald-100/80">
                        Penghasilan Bulanan (Rp)
                      </label>
                      <input
                        type="number"
                        min={0}
                        step={100000}
                        value={incomeMonthly}
                        onChange={(e) =>
                          setIncomeMonthly(Number(e.target.value) || 0)
                        }
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-[#a3e635] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs text-emerald-100/80">
                        Bonus / Pendapatan Lain (Rp)
                      </label>
                      <input
                        type="number"
                        min={0}
                        step={100000}
                        value={bonusMonthly}
                        onChange={(e) =>
                          setBonusMonthly(Number(e.target.value) || 0)
                        }
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-[#a3e635] focus:outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="block text-xs text-emerald-100/80">
                        Total Harta Simpanan 1 Tahun (Rp)
                      </label>
                      <input
                        type="number"
                        min={0}
                        step={500000}
                        value={totalAssets}
                        onChange={(e) =>
                          setTotalAssets(Number(e.target.value) || 0)
                        }
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-[#a3e635] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs text-emerald-100/80">
                        Hutang Jatuh Tempo (Rp)
                      </label>
                      <input
                        type="number"
                        min={0}
                        step={500000}
                        value={shortTermDebt}
                        onChange={(e) =>
                          setShortTermDebt(Number(e.target.value) || 0)
                        }
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-[#a3e635] focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <div className="rounded-xl border border-[#a3e635]/30 bg-black/40 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-100/75">
                    <span>
                      Total Dihitung:{" "}
                      <strong className="text-white">
                        {formatRupiah(zakatResult.base)}
                      </strong>
                    </span>
                    <span>
                      Nishab {zakatResult.periodLabel}:{" "}
                      <strong className="text-white">
                        {formatRupiah(zakatResult.nishab)}
                      </strong>
                    </span>
                  </div>

                  <div className="mt-4 flex flex-col justify-between gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs text-emerald-100/70">
                        Kewajiban Zakat (2,5%)
                      </p>
                      <p className="mt-0.5 text-2xl font-bold text-[#a3e635]">
                        {formatRupiah(zakatResult.zakatAmount)}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                        zakatResult.wajib
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-amber-500/20 text-amber-300"
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>
                        {zakatResult.wajib
                          ? "Memenuhi Nishab (Wajib Zakat)"
                          : "Belum Mencapai Nishab"}
                      </span>
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {tab === "donasi" && (
              <motion.div
                key="donasi"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid gap-6 lg:grid-cols-12"
              >
                <div className="space-y-3 lg:col-span-5">
                  <h2 className="text-lg font-bold text-white">
                    Program Donasi Aktif
                  </h2>
                  {donationPrograms.map((prog) => {
                    const pct = Math.min(
                      100,
                      Math.round((prog.raised / prog.target) * 100)
                    );
                    const active = selectedProgram === prog.id;
                    return (
                      <button
                        key={prog.id}
                        type="button"
                        onClick={() => {
                          setSelectedProgram(prog.id);
                          setDonationSubmitted(false);
                        }}
                        className={`w-full cursor-pointer rounded-xl border p-4 text-left transition-colors ${
                          active
                            ? "border-[#a3e635] bg-[#a3e635]/10"
                            : "border-white/10 bg-black/25 hover:border-white/25"
                        }`}
                      >
                        <p className="text-sm font-semibold text-white">
                          {prog.name}
                        </p>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-[#a3e635]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <p className="mt-2 font-mono text-[11px] text-emerald-100/75">
                          Terkumpul {formatRupiah(prog.raised)} ({pct}%)
                        </p>
                      </button>
                    );
                  })}
                </div>

                <form
                  onSubmit={handleDonationSubmit}
                  className="space-y-4 rounded-xl border border-white/10 bg-black/30 p-5 lg:col-span-7"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <Coins className="h-4 w-4 text-[#a3e635]" />
                    <span>Simulasi Transaksi Donasi</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {[50_000, 100_000, 250_000, 500_000].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => {
                          setDonationAmount(amt);
                          setDonationSubmitted(false);
                        }}
                        className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          donationAmount === amt
                            ? "bg-[#a3e635] text-[#052e16]"
                            : "border border-white/15 bg-white/[0.03] text-zinc-200 hover:bg-white/10"
                        }`}
                      >
                        {formatRupiah(amt)}
                      </button>
                    ))}
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-1">
                      <label className="text-xs text-emerald-100/80">
                        Nominal Donasi (Rp)
                      </label>
                      <input
                        type="number"
                        min={10000}
                        step={10000}
                        required
                        value={donationAmount}
                        onChange={(e) => {
                          setDonationAmount(Number(e.target.value) || 0);
                          setDonationSubmitted(false);
                        }}
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2 text-sm text-white focus:border-[#a3e635] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-emerald-100/80">
                        Nama Donatur
                      </label>
                      <input
                        type="text"
                        required
                        value={donorName}
                        onChange={(e) => {
                          setDonorName(e.target.value);
                          setDonationSubmitted(false);
                        }}
                        placeholder="Hamba Allah / Nama Anda"
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2 text-sm text-white focus:border-[#a3e635] focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#a3e635] px-5 py-2.5 text-xs font-bold text-[#052e16] transition-transform hover:scale-[1.02]"
                  >
                    <span>Simulasikan Pembayaran</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  {donationSubmitted && (
                    <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-xs text-emerald-200">
                      <p className="font-semibold text-white">
                        Simulasi Transaksi Berhasil Dicatat
                      </p>
                      <p className="mt-1">
                        Donatur: <b>{donorName}</b> · Nominal:{" "}
                        <b>{formatRupiah(donationAmount)}</b> · Program:{" "}
                        <b>
                          {
                            donationPrograms.find(
                              (p) => p.id === selectedProgram
                            )?.name
                          }
                        </b>
                      </p>
                    </div>
                  )}
                </form>
              </motion.div>
            )}

            {tab === "rbac" && (
              <motion.div
                key="rbac"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="text-xl font-bold text-white">
                      Simulasi Role-Based Access Control (RBAC)
                    </h2>
                    <p className="mt-1 text-xs text-emerald-100/75">
                      Pilih peran untuk melihat pembagian hak akses antara User,
                      Sekretaris, dan Admin.
                    </p>
                  </div>

                  <div className="flex gap-1.5 rounded-xl border border-white/10 bg-black/30 p-1">
                    {(["user", "sekretaris", "admin"] as const).map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setRbacRole(role)}
                        className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
                          rbacRole === role
                            ? "bg-[#a3e635] text-[#052e16]"
                            : "text-zinc-300 hover:text-white"
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="space-y-4 rounded-xl border border-white/10 bg-black/30 p-5 lg:col-span-7">
                    <div className="flex items-center justify-between">
                      <h3 className="flex items-center gap-2 text-lg font-bold text-white">
                        {rbacRole === "user" && (
                          <Users className="h-4 w-4 text-[#a3e635]" />
                        )}
                        {rbacRole === "sekretaris" && (
                          <CalendarCheck className="h-4 w-4 text-[#a3e635]" />
                        )}
                        {rbacRole === "admin" && (
                          <ShieldCheck className="h-4 w-4 text-[#a3e635]" />
                        )}
                        <span>{rbacMatrix[rbacRole].title}</span>
                      </h3>
                      <span className="rounded-full bg-[#a3e635]/15 px-2.5 py-0.5 font-mono text-[11px] text-[#a3e635]">
                        {rbacMatrix[rbacRole].badge}
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed text-emerald-100/80 sm:text-sm">
                      {rbacMatrix[rbacRole].summary}
                    </p>

                    <ul className="space-y-2 border-t border-white/10 pt-3 text-xs text-white sm:text-sm">
                      {rbacMatrix[rbacRole].permissions.map((perm) => (
                        <li key={perm} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#a3e635]" />
                          <span>{perm}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3 lg:col-span-5">
                    {rbacMatrix[rbacRole].sampleMetrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-white/10 bg-black/30 p-4"
                      >
                        <p className="text-xs text-emerald-100/70">{m.label}</p>
                        <p className="mt-1 text-xl font-bold text-white">
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
