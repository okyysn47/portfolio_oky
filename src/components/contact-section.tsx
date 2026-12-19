"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { CopyEmailButton } from "@/components/copy-email-button";
import { profile } from "@/data/portfolio";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative bg-[#050505] py-20 sm:py-28 md:py-40"
    >
      <div
        aria-hidden="true"
        className="via-iron absolute top-0 right-0 left-0 h-[1px] bg-gradient-to-r from-transparent to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 blur-[80px]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(20,56,42,0.3) 0%, transparent 70%)",
        }}
      />

      <div className="section-container relative z-10">
        <div className="mb-12 text-center sm:mb-16 md:mb-20">
          <span className="text-ember mb-3 block text-xs font-semibold tracking-[0.25em] uppercase sm:mb-4">
            Get in Touch
          </span>
          <h2 className="px-2 text-2xl leading-[1.15] font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            Let&apos;s Build Something Meaningful
          </h2>
          <p className="text-ash mx-auto mt-3 max-w-xl px-2 text-sm leading-relaxed font-normal sm:mt-4 sm:text-base md:mt-6 md:text-lg">
            Terbuka untuk peluang kerja di bidang IT, Sistem Informasi, Data,
            Administrasi, maupun Operasional.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-6 sm:gap-8 md:grid-cols-2 md:gap-12">
          {/* Left card: Contact Details matching reference */}
          <div className="glass-card flex flex-col justify-between p-6 sm:p-8 md:p-10">
            <div>
              <h3 className="mb-6 text-xl font-bold text-white">
                Contact Details
              </h3>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <span className="text-ember mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#14382a] bg-[#14382a]/30">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-ash mb-1 text-xs font-semibold tracking-wider uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="block text-sm font-medium text-white transition-colors hover:text-[#D1D9B8]"
                    >
                      {profile.email}
                    </a>
                    <div className="mt-2">
                      <CopyEmailButton email={profile.email} />
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="text-ember mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#14382a] bg-[#14382a]/30">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-ash mb-1 text-xs font-semibold tracking-wider uppercase">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={profile.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-sm font-medium text-white transition-colors hover:text-[#D1D9B8]"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="text-ember mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#14382a] bg-[#14382a]/30">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-ash mb-1 text-xs font-semibold tracking-wider uppercase">
                      Location
                    </p>
                    <p className="text-sm font-medium text-white">
                      {profile.location}, Indonesia
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="relative mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="absolute inset-1 animate-ping rounded-full bg-emerald-400/25" />
                  </span>
                  <div>
                    <p className="text-ash mb-1 text-xs font-semibold tracking-wider uppercase">
                      Availability
                    </p>
                    <p className="text-sm font-medium text-white">
                      {profile.availability}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right card: Contact Form */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
