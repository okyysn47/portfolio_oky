import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { CopyEmailButton } from "@/components/copy-email-button";
import { ContactForm } from "@/components/contact-form";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description: `Hubungi ${profile.name} melalui email atau WhatsApp.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10 px-5 pt-28 pb-16 sm:px-10">
      <FadeIn>
        <div className="space-y-3">
          <p className="font-mono text-xs tracking-widest text-[#3d8b6b] uppercase">
            Get in Touch
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-[#e8e6d9] sm:text-4xl">
            Contact
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
            Silakan hubungi saya untuk kesempatan kerja, magang, atau diskusi
            proyek di bidang IT, Sistem Informasi, Data, Administrasi, dan
            Operasional.
          </p>
        </div>
      </FadeIn>

      <FadeIn delay={0.05}>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
              <Mail className="h-3.5 w-3.5 text-[#3d8b6b]" />
              <span>Email</span>
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="mt-2 block truncate text-sm font-medium text-[#e8e6d9] hover:underline"
            >
              {profile.email}
            </a>
            <div className="mt-3">
              <CopyEmailButton email={profile.email} />
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
              <Phone className="h-3.5 w-3.5 text-[#3d8b6b]" />
              <span>Telepon / WhatsApp</span>
            </div>
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-[#e8e6d9] hover:underline"
            >
              <span>{profile.phone}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
              <MapPin className="h-3.5 w-3.5 text-[#3d8b6b]" />
              <span>Lokasi</span>
            </div>
            <p className="mt-2 text-sm font-medium text-[#e8e6d9]">
              {profile.location}
            </p>
            <p className="mt-1 text-xs text-zinc-500">Indonesia</p>
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-[#e8e6d9]">
            Kirim Pesan Langsung
          </h2>
          <ContactForm />
        </div>
      </FadeIn>
    </div>
  );
}
