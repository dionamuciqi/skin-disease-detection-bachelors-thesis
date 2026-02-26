import { useState } from "react";
import PhoneImg from "../assets/phone.svg?react";

function ContactMethod({ phone, name, label = "Phone", note = "Available 09:00–17:00" }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(phone);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // fallback: do nothing
    }
  };

  return (
    <a
      href={`tel:${phone}`}
      className="group relative w-full max-w-md overflow-hidden rounded-2xl border border-black/10 bg-white/60 backdrop-blur-md shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl"
    >
      {/* subtle top highlight */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-black/20 to-transparent opacity-60" />

      {/* soft pink glow */}
      <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-pink-300/20 blur-3xl transition-opacity group-hover:opacity-80 opacity-40" />
      <div className="pointer-events-none absolute -right-16 -bottom-16 h-48 w-48 rounded-full bg-rose-200/20 blur-3xl transition-opacity group-hover:opacity-80 opacity-40" />

      <div className="relative p-6">
        <div className="flex items-start justify-between gap-4">
          {/* icon + label */}
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-black text-white shadow-sm transition group-hover:scale-[1.02]">
              <PhoneImg className="h-6 w-6" />
            </div>

            <div className="flex flex-col">
              <span className="text-sm font-medium text-gray-500">{label}</span>
              <span className="text-lg font-semibold text-gray-900">{name}</span>
              <span className="mt-1 text-xs text-gray-500">{note}</span>
            </div>
          </div>

          {/* badge */}
          <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-3 py-1 text-xs text-gray-700">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Online
          </span>
        </div>

        {/* phone row */}
        <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-black/10 bg-white/70 px-4 py-3">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500">Phone number</span>
            <span className="font-semibold text-gray-900">{phone}</span>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="rounded-lg border border-black/10 bg-white px-3 py-2 text-sm font-medium text-gray-800 transition hover:bg-black hover:text-white"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        {/* CTA hint */}
        <div className="mt-4 text-xs text-gray-500">
          Tip: Click anywhere on the card to call instantly.
        </div>
      </div>
    </a>
  );
}

export default ContactMethod;