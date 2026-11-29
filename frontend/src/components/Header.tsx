"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { ChevronDown, Menu, Plus, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

const accountLinks = [
  { href: "/my-listings", labelKey: "my_listings" },
  { href: "/profile", labelKey: "profile" },
  { href: "/settings", labelKey: "settings" },
];

const navLink = "px-3 py-2.5 font-medium hover:text-primary";
const panelLink = "block w-full px-4 py-3 text-left font-medium hover:bg-surface-muted";
const addButton =
  "inline-flex items-center justify-center gap-1.5 rounded-full bg-foreground px-5 py-2.5 font-medium text-surface hover:bg-primary-hover";

export default function Header() {
  const [openPanel, setOpenPanel] = useState<"mobile" | "account" | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const { t } = useLanguage();

  const close = () => setOpenPanel(null);
  const toggle = (panel: "mobile" | "account") =>
    setOpenPanel((current) => (current === panel ? null : panel));

  const handleLogout = () => {
    close();
    logout();
  };

  useEffect(() => {
    if (!openPanel) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpenPanel(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPanel(null);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openPanel]);

  const addListing = (
    <Link href="/sell" className={addButton} onClick={close}>
      <Plus className="h-4 w-4" aria-hidden="true" />
      {t("add_listing")}
    </Link>
  );

  const accountItems = (
    <>
      {accountLinks.map(({ href, labelKey }) => (
        <Link key={href} href={href} className={panelLink} onClick={close}>
          {t(labelKey)}
        </Link>
      ))}
      <button type="button" className={panelLink} onClick={handleLogout}>
        {t("logout")}
      </button>
    </>
  );

  return (
    <header ref={headerRef} className="sticky top-0 z-10 bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="font-display text-[22px] font-bold tracking-tight" onClick={close}>
          better<span className="text-accent">.</span>marketplace
        </Link>

        <div className="flex items-center gap-2">
          <nav className="hidden items-center gap-2 md:flex">
            <Link href="/listings" className={navLink}>
              {t("browse")}
            </Link>

            {/* Rendered only once the stored login is read, to avoid a hydration mismatch */}
            {!isLoading &&
              (isAuthenticated ? (
                <div className="relative">
                  <button
                    type="button"
                    className={`${navLink} flex items-center gap-1`}
                    aria-expanded={openPanel === "account"}
                    onClick={() => toggle("account")}
                  >
                    {user?.name}
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                  {openPanel === "account" && (
                    <div className="absolute right-0 mt-2 w-52 overflow-hidden rounded-xl border border-border bg-surface py-1 shadow-lg">
                      {accountItems}
                    </div>
                  )}
                </div>
              ) : (
                <Link href="/login" className={navLink}>
                  {t("login")}
                </Link>
              ))}
          </nav>

          <LanguageSwitcher />

          <div className="hidden md:block">{addListing}</div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-surface-muted md:hidden"
            aria-expanded={openPanel === "mobile"}
            aria-label={t("open_menu")}
            onClick={() => toggle("mobile")}
          >
            {openPanel === "mobile" ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {openPanel === "mobile" && (
        <nav className="absolute inset-x-0 top-full border-b border-border bg-surface py-2 shadow-lg md:hidden">
          <div className="px-4 py-2">{addListing}</div>
          <Link href="/listings" className={panelLink} onClick={close}>
            {t("browse")}
          </Link>
          {!isLoading &&
            (isAuthenticated ? (
              accountItems
            ) : (
              <Link href="/login" className={panelLink} onClick={close}>
                {t("login")}
              </Link>
            ))}
        </nav>
      )}
    </header>
  );
}
