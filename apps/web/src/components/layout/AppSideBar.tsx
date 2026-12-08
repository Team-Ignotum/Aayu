"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Activity,
  ChevronRight,
  Menu,
  MoreHorizontal,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";

import { navigationSections } from "@/config/navigation";

export function AppSideBar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((open) => !open)}
        className="fixed left-3 top-3 z-50 inline-flex size-9 items-center justify-center rounded-lg bg-sidebar text-sidebar-foreground shadow-overlay focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring md:hidden"
      >
        {mobileOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-foreground/30 md:hidden"
        />
      )}

      <aside
        aria-label="Main sidebar"
        className={`fixed inset-y-0 left-0 z-40 flex h-dvh shrink-0 flex-col overflow-y-auto scrollbar-hidden border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[width,transform] duration-150 ease-out md:sticky md:top-0 md:translate-x-0 ${
          collapsed ? "w-[248px] md:w-[68px]" : "w-[248px]"
        } ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="shrink-0 border-b border-sidebar-border/80">
          <div
            className={`flex h-16 items-center gap-3 px-4 ${
              collapsed ? "md:justify-center md:px-2" : ""
            }`}
          >
            <div className="size-9 shrink-0 overflow-hidden rounded-lg bg-white shadow-card ring-1 ring-white/10">
              <Image
                src="/AAYU.png"
                alt="AAYU logo"
                width={36}
                height={36}
                className="size-full object-contain"
              />
            </div>

            <div className={`min-w-0 flex-1 ${collapsed ? "md:hidden" : ""}`}>
              <p className="truncate text-base font-semibold leading-5 tracking-wide">
                AAYU
              </p>
              <p className="mt-0.5 truncate text-xs leading-4 text-sidebar-foreground/60">
                Predictive health platform
              </p>
            </div>

            <button
              type="button"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-expanded={!collapsed}
              onClick={() => setCollapsed((value) => !value)}
              className="ml-auto hidden size-8 shrink-0 items-center justify-center rounded-lg text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring md:inline-flex"
            >
              {collapsed ? (
                <PanelLeftOpen size={16} aria-hidden="true" />
              ) : (
                <PanelLeftClose size={16} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div className={`px-3 py-3 ${collapsed ? "md:px-2" : ""}`}>
          <p
            className={`mb-2 px-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-sidebar-foreground/45 ${
              collapsed ? "md:hidden" : ""
            }`}
          >
            Active project
          </p>
          <Link
            href="/active-project"
            aria-label="Active project: HD Predictive Modelling Study"
            title="HD Predictive Modelling Study"
            className={`group flex min-h-14 items-center gap-3 rounded-lg border border-sidebar-border bg-sidebar-accent/60 px-3 text-sidebar-foreground hover:border-primary/50 hover:bg-sidebar-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring ${
              collapsed
                ? "md:h-10 md:min-h-10 md:justify-center md:px-0"
                : ""
            }`}
            onClick={() => setMobileOpen(false)}
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/20 text-sidebar-primary-foreground">
              <Activity size={16} aria-hidden="true" />
            </span>
            <span
              className={`min-w-0 flex-1 ${collapsed ? "md:hidden" : ""}`}
            >
              <span className="block truncate text-sm font-semibold leading-5">
                HD Predictive
              </span>
              <span className="mt-0.5 block truncate text-xs text-sidebar-foreground/60">
                Modelling Study
              </span>
            </span>
            <ChevronRight
              size={14}
              className={`shrink-0 text-sidebar-foreground/50 transition-transform group-hover:translate-x-0.5 ${
                collapsed ? "md:hidden" : ""
              }`}
              aria-hidden="true"
            />
          </Link>
        </div>

        <nav
          aria-label="Primary navigation"
          className={`flex-1 space-y-4 px-3 pb-4 ${
            collapsed ? "md:px-2" : ""
          }`}
        >
          {navigationSections.map((section) => (
            <section key={section.label}>
              <h2
                className={`mb-1.5 px-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-sidebar-foreground/45 ${
                  collapsed ? "md:hidden" : ""
                }`}
              >
                {section.label}
              </h2>
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);
                  const Icon = item.icon;

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-label={item.label}
                        aria-current={isActive ? "page" : undefined}
                        title={item.label}
                        onClick={() => setMobileOpen(false)}
                        className={`relative flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring ${
                          collapsed
                            ? "md:justify-center md:gap-0 md:px-0"
                            : ""
                        } ${
                          isActive
                            ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-card"
                            : "text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                        }`}
                      >
                        {isActive && (
                          <span
                            className="absolute -left-3 h-5 w-0.5 rounded-r-full bg-white md:-left-2"
                            aria-hidden="true"
                          />
                        )}
                        <Icon
                          size={18}
                          strokeWidth={isActive ? 2.2 : 1.8}
                          className="shrink-0"
                          aria-hidden="true"
                        />
                        <span
                          className={`truncate ${
                            collapsed ? "md:hidden" : ""
                          }`}
                        >
                          {item.label}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </nav>

        <div
          className={`mt-auto border-t border-sidebar-border p-3 ${
            collapsed ? "md:p-2" : ""
          }`}
        >
          <Link
            href="/management/settings"
            aria-label="Open account settings"
            title="Account settings"
            className={`flex h-12 items-center gap-3 rounded-lg px-2 text-sidebar-foreground hover:bg-sidebar-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring ${
              collapsed ? "md:justify-center md:px-0" : ""
            }`}
            onClick={() => setMobileOpen(false)}
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-sm font-semibold text-on-primary-soft ring-2 ring-white/10">
              AR
            </span>
            <span
              className={`min-w-0 flex-1 ${collapsed ? "md:hidden" : ""}`}
            >
              <span className="block truncate text-sm font-semibold leading-5">
                Aayu Research
              </span>
              <span className="block truncate text-xs text-sidebar-foreground/55">
                Clinical workspace
              </span>
            </span>
            <MoreHorizontal
              size={16}
              className={`shrink-0 text-sidebar-foreground/50 ${
                collapsed ? "md:hidden" : ""
              }`}
              aria-hidden="true"
            />
          </Link>
        </div>
      </aside>
    </>
  );
}
