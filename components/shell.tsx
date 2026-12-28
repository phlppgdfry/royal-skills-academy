"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Icon } from "./icon";
import { useProgress } from "./progress-provider";
import { totalXP } from "@/lib/progress/model";

const ranks = ["Apprentice", "Specialist", "Operator", "Strategist", "Entrepreneur", "Founder", "Executive", "Business Architect", "Capital Allocator", "Emperor"];

const links = [
  { href: "/", label: "Vandaag", icon: "today" },
  { href: "/academies/", label: "Academies", icon: "book" },
  { href: "/search/", label: "Zoeken", icon: "book" },
  { href: "/progress/", label: "Voortgang", icon: "chart" },
  { href: "/practice/", label: "Oefenen", icon: "chat" },
  { href: "/mastery/", label: "Mastery & naslag", icon: "castle" },
  { href: "/mentor/", label: "Reflectie", icon: "compass" },
  { href: "/review/", label: "Herhalen", icon: "clock" },
  { href: "/labs/marketing/", label: "Marketing Lab", icon: "chart" },
  { href: "/labs/product/", label: "Product Lab", icon: "compass" },
  { href: "/labs/finance/", label: "Finance Lab", icon: "chart" },
  { href: "/labs/systems/", label: "Systemen", icon: "compass" },
  { href: "/labs/leadership/", label: "Besluiten", icon: "compass" },
  { href: "/labs/capital/", label: "Allocatie", icon: "chart" },
  { href: "/ventures/", label: "Venturelogboek", icon: "compass" },
  { href: "/sources/", label: "Bronnen", icon: "sources" },
  { href: "/settings/", label: "Instellingen", icon: "settings" },
];

export function Shell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const { status, progress, message } = useProgress();
  const xp = totalXP(progress);
  const level = Math.min(100, 1 + Math.floor(xp / 100));
  const rank = ranks[Math.floor((level - 1) / 10)];
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Naar de inhoud
      </a>
      <aside className="sidebar">
        <Link
          href="/"
          className="brand"
          aria-label="Royal Skills Academy, vandaag"
        >
          <Icon name="crown" size={34} />
          <span>
            Royal Skills{" "}<small>Academy</small>
          </span>
        </Link>
        <button
          className="menu-toggle"
          aria-expanded={menu}
          aria-controls="main-nav"
          onClick={() => setMenu(!menu)}
        >
          {menu ? "Menu sluiten" : "Menu openen"}
        </button>
        <nav
          id="main-nav"
          aria-label="Hoofdnavigatie"
          className={menu ? "nav-open" : ""}
        >
          {links.map((link) => {
            const active =
              link.href === "/"
                ? path === "/"
                : path.startsWith(link.href.replace(/\/$/, ""));
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenu(false)}
              >
                <Icon name={link.icon} />
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="sidebar-foot">
          <p>
            Van inzicht
            <br />
            <span>naar toepassing.</span>
          </p>
          <span className="sidebar-caption">
            Je persoonlijke ondernemersopleiding
          </span>
        </div>
      </aside>
      <div className="workspace">
        <header className="topbar">
          <span className="topbar-title">Jouw leerwerkplek</span>
          <div className="profile-chip">
            <span className="profile-avatar">J</span>
            <span>
              {status === "loading"
                ? "Voortgang laden…"
                : `Level ${level} · ${rank}`}
              <small>
                {status === "loading"
                  ? ""
                  : `${xp} XP · alleen in deze browser`}
              </small>
            </span>
          </div>
        </header>
        {message && (
          <div className="storage-banner" role="status">
            <Icon name="shield" />
            <p>
              {message} <Link href="/settings/">Naar backup en herstel</Link>
            </p>
          </div>
        )}
        {Boolean(progress.drafts?.length) && (
          <div className="storage-banner" role="status">
            <Icon name="shield" />
            <p>
              {progress.drafts!.length} automatisch bewaarde concepten{status === "session" ? " alleen in dit tabblad" : " in deze browser"}.
              {" "}Concepten tellen pas mee na bewust indienen en zitten in je JSON-backup.
              {" "}<Link href="/settings/">Backup en conceptbeheer</Link>
            </p>
          </div>
        )}
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer className="app-footer">
          <span>Royal Skills Academy</span>
          <span>Leren. Oefenen. Toepassen.</span>
          <Link href="/settings/">Je gegevens blijven van jou</Link>
        </footer>
      </div>
    </div>
  );
}
