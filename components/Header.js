"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems, serviceItems } from "@/data/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Primary navigation">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <span className="brand-mark">S</span>
          <span>
            <strong>Suvidaha</strong>
            <small>Services & Engineers</small>
          </span>
        </Link>

        <button
          className="nav-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "×" : "☰"}
        </button>

        <div className={`nav-links ${open ? "open" : ""}`}>
          {navItems.map((item) =>
            item.label === "Services" ? (
              <div className="dropdown" key={item.href}>
                <Link
                  className={pathname === item.href ? "active" : ""}
                  href={item.href}
                  onClick={() => setOpen(false)}
                >
                  Services <span>⌄</span>
                </Link>
                <div className="dropdown-menu">
                  {serviceItems.map((service) => (
                    <Link href="/services" key={service.title} onClick={() => setOpen(false)}>
                      {service.title}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                className={pathname === item.href ? "active" : ""}
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            )
          )}
          <Link className="nav-cta" href="/request-quote" onClick={() => setOpen(false)}>
            Request Quote
          </Link>
        </div>
      </nav>
    </header>
  );
}
