"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageSquare, Send } from "lucide-react";
import { profile } from "@/data/portfolio";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const buildMessageText = () => {
    return `Halo ${profile.name},\n\nNama: ${name}\nEmail: ${email}\n\n${message}`;
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(
      subject.trim() || `Pesan Portfolio dari ${name}`
    );
    const mailtoBody = encodeURIComponent(buildMessageText());
    window.location.href = `mailto:${profile.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setStatus("sent");
  };

  const handleWhatsAppOpen = () => {
    const text = encodeURIComponent(
      `Halo ${profile.name}, saya ${name || "(Nama)"} — ${
        subject ? `[${subject}] ` : ""
      }${message || "ingin berdiskusi lebih lanjut."}`
    );
    window.open(
      `${profile.whatsappUrl}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <form
      onSubmit={handleEmailSubmit}
      className="glass-card space-y-4 p-6 sm:p-8 md:p-10"
    >
      <h3 className="mb-2 text-xl font-bold text-white">Send Message</h3>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-name"
          className="text-ash block text-xs font-semibold tracking-wider uppercase"
        >
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama Anda"
          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-[#8a8a8d] transition-colors focus:border-[#14382a] focus:outline-none"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-email"
          className="text-ash block text-xs font-semibold tracking-wider uppercase"
        >
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nama@email.com"
          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-[#8a8a8d] transition-colors focus:border-[#14382a] focus:outline-none"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-subject"
          className="text-ash block text-xs font-semibold tracking-wider uppercase"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Peluang kerja / Kolaborasi proyek"
          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-[#8a8a8d] transition-colors focus:border-[#14382a] focus:outline-none"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="text-ash block text-xs font-semibold tracking-wider uppercase"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tulis pesan Anda di sini..."
          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-[#8a8a8d] transition-colors focus:border-[#14382a] focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <motion.button
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#14382a] px-6 py-3 text-xs font-semibold text-[#D1D9B8] transition-colors hover:bg-[#1c4d3a]"
        >
          <Mail className="h-3.5 w-3.5" />
          <span>Send Message</span>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={handleWhatsAppOpen}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-xs font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.08]"
        >
          <MessageSquare className="h-3.5 w-3.5" />
          <span>WhatsApp</span>
        </motion.button>
      </div>

      {status === "sent" && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-1.5 text-xs text-emerald-400"
        >
          <Send className="h-3.5 w-3.5" />
          <span>
            Aplikasi email Anda dibuka dengan draf pesan ke {profile.email}.
          </span>
        </motion.p>
      )}
    </form>
  );
}
