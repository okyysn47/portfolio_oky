import React from "react";

export function LaravelLogo({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M21.5 7.2 17 4.6a.7.7 0 0 0-.7 0L11.8 7.2a.7.7 0 0 0-.35.6v5.2l-3.8 2.2V4.8a.7.7 0 0 0-.35-.6L2.8 1.6a.7.7 0 0 0-.7 0L-.4 4.2m17.4 8.2-4.5 2.6-4.5-2.6m9-5.2v5.2l-4.5 2.6V9.8l4.5-2.6Zm-9-2.4v10.4l4.5 2.6 4.5-2.6"
        transform="translate(2 2) scale(0.85)"
        stroke="#FF2D20"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MySqlLogo({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <ellipse cx="12" cy="6" rx="7.5" ry="3" stroke="#00A6E8" strokeWidth="1.8" />
      <path
        d="M4.5 6v5.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6"
        stroke="#00A6E8"
        strokeWidth="1.8"
      />
      <path
        d="M4.5 11.5V17c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5.5"
        stroke="#F29111"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function SystemAnalysisLogo({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="6.5" height="5" rx="1.2" stroke="#D1D9B8" strokeWidth="1.8" />
      <rect x="14.5" y="9.5" width="6.5" height="5" rx="1.2" stroke="#3d8b6b" strokeWidth="1.8" />
      <rect x="14.5" y="16" width="6.5" height="5" rx="1.2" stroke="#D1D9B8" strokeWidth="1.8" />
      <path
        d="M6.25 8v4h8.25M6.25 12v6.5h8.25"
        stroke="#3d8b6b"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function QaTestingLogo({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2.5 4.5 5.8v5.4c0 4.9 3.2 9.4 7.5 10.6 4.3-1.2 7.5-5.7 7.5-10.6V5.8L12 2.5Z"
        stroke="#10B981"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="m8.8 12.2 2.2 2.2 4.4-4.6"
        stroke="#D1D9B8"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AdminDataLogo({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="3.5" width="16" height="17" rx="2" stroke="#38BDF8" strokeWidth="1.8" />
      <path
        d="M4 9h16M9.5 9v11.5M14.5 9v11.5M4 14.5h16"
        stroke="#D1D9B8"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WordLogo({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" fill="#2B579A" />
      <path
        d="M7 8l2 8 3-6 3 6 2-8"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ExcelLogo({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" fill="#217346" />
      <path
        d="m8.2 8.2 7.6 7.6m0-7.6-7.6 7.6"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PowerPointLogo({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" fill="#D24726" />
      <path
        d="M9 16.5v-9h4a2.8 2.8 0 0 1 0 5.6H9"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OperationalSopLogo({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="3" stroke="#F59E0B" strokeWidth="1.8" />
      <path
        d="M12 3.5v2.2M12 18.3v2.2M4.6 7.8l1.9 1.1M17.5 15.1l1.9 1.1M3.5 12h2.2M18.3 12h2.2M4.6 16.2l1.9-1.1M17.5 8.9l1.9-1.1"
        stroke="#D1D9B8"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
