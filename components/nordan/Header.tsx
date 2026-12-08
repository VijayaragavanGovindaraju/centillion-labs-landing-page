"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { c, labels } from "@/lib/content";

export default function Header() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const primaryNav = c.nav.filter((item) => item.href !== "#contact");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive("#" + entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -65%" },
    );

    document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const mq = window.matchMedia("(min-width: 901px)");
    const close = () => setMenuOpen(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    mq.addEventListener("change", close);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      mq.removeEventListener("change", close);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container header-bar">
        <a
          className="wordmark"
          href="#top"
          aria-label={c.brand}
          onClick={() => setMenuOpen(false)}
        >
          <span className="wordmark-mark" aria-hidden="true" />
          <span>{c.wordmark}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {primaryNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "location" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="header-stack">
            <a
              className="header-stack-cta"
              href="#contact"
              onClick={() => setMenuOpen(false)}
            >
              <span>{c.headerCta}</span>{" "}
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </a>

            <div
              className="mode-switcher"
              role="group"
              aria-label="View mode selector"
            >
              <Link
                href="/"
                className="mode-switcher-btn is-active"
                aria-current="page"
              >
                Human
              </Link>
              <a href="/index.md" className="mode-switcher-btn">
                Agent
              </a>
            </div>
          </div>

          <button
            type="button"
            className="menu-btn"
            aria-label={labels.menu}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-drawer" aria-label="Mobile navigation">
          {c.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
