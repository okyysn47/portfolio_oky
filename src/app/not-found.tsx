import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-start justify-center px-5 pt-28 pb-16 sm:px-10">
      <p className="font-mono text-xs tracking-widest text-[#3d8b6b] uppercase">
        404 / Not Found
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#e8e6d9] sm:text-5xl">
        Halaman tidak ditemukan.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
        Halaman yang Anda cari tidak tersedia atau telah dipindahkan.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#14382a] px-5 py-2.5 text-xs font-medium text-[#e8e6d9] transition-colors hover:bg-[#1a4937]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Kembali ke Home</span>
      </Link>
    </div>
  );
}
