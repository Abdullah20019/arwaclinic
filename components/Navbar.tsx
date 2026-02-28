"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { clinicInfo, navItems } from "@/lib/site-data";

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
      <path
        d="M6 6l12 12M18 6L6 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isItemActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return pathname === "/";
    return pathname === href;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-clinic-silver/40 bg-white/85 backdrop-blur-md">
      <div className="container-shell flex h-20 items-center justify-between">
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative h-11 w-11 overflow-hidden rounded-full border border-clinic-silver/40">
            <Image
              src={clinicInfo.logo}
              alt={clinicInfo.name}
              fill
              className="object-cover"
              sizes="44px"
            />
          </div>
          <span>
            <span className="block text-sm font-medium uppercase tracking-[0.16em] text-clinic-slate">
              Dental Clinic
            </span>
            <span className="block text-base font-semibold text-clinic-ink group-hover:text-clinic-blue">
              {clinicInfo.name}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition hover:text-clinic-blue ${
                isItemActive(item.href) ? "text-clinic-ink" : "text-clinic-slate"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <motion.a
            href="/contact-us"
            whileHover={{ scale: 1.03, y: -2 }}
            transition={{ type: "spring", stiffness: 350, damping: 18 }}
            className="rounded-full bg-clinic-blue px-5 py-2.5 text-sm font-semibold text-white shadow-card"
          >
            Book Appointment
          </motion.a>
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-full border border-clinic-silver/70 text-clinic-ink lg:hidden"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-clinic-silver/30 bg-white lg:hidden">
          <div className="container-shell flex flex-col gap-2 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2 text-sm font-medium text-clinic-slate hover:bg-clinic-sky/40 hover:text-clinic-ocean"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact-us"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-full bg-clinic-blue px-4 py-2 text-center text-sm font-semibold text-white"
            >
              Book Appointment
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
