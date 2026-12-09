"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Activity,
  ChevronRight,
  Menu,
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
        className={`fixed inset-y-0 left-0 z-40 flex h-dvh shrink-0 flex-col overflow-hidden border-r border-sidebar-border bg-sidebar text-sidebar-foreground shadow-overlay transition-[width,transform] duration-150 ease-out md:sticky md:top-0 md:translate-x-0 md:shadow-none ${
          collapsed ? "w-[248px] md:w-[68px]" : "w-[248px]"
        } ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="shrink-0 border-b border-sidebar-border/80 bg-sidebar">
          <div
            className={`flex h-16 items-center gap-3 px-4 ${
              collapsed
                ? "group/sidebar-header md:relative md:justify-center md:px-2"
                : ""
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
              <p className="mt-0.5 text-xs font-medium leading-4 text-sidebar-foreground/80">
                Predictive health platform
              </p>
            </div>

            <button
              type="button"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-expanded={!collapsed}
              onClick={() => setCollapsed((value) => !value)}
              className={`hidden size-8 shrink-0 items-center justify-center rounded-lg text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring md:inline-flex ${
                collapsed
                  ? "md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:bg-sidebar md:opacity-0 md:transition-opacity md:duration-150 md:focus-visible:opacity-100 md:group-hover/sidebar-header:opacity-100"
                  : "ml-auto"
              }`}
            >
              {collapsed ? (
                <PanelLeftOpen size={16} aria-hidden="true" />
              ) : (
                <PanelLeftClose size={16} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div
          className={`shrink-0 px-3 pb-2 pt-2 ${
            collapsed ? "md:px-2" : ""
          }`}
        >
          <p
            className={`mb-1.5 px-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-sidebar-foreground/55 ${
              collapsed ? "md:hidden" : ""
            }`}
          >
            Active project
          </p>
          <Link
            href="/active-project"
            aria-label="Active project: HD Predictive Modelling Study"
            title="HD Predictive Modelling Study"
            className={`group flex h-12 items-center gap-2.5 rounded-lg border border-sidebar-border bg-sidebar-accent/60 px-2.5 text-sidebar-foreground hover:border-primary/50 hover:bg-sidebar-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring ${
              collapsed ? "md:h-9 md:justify-center md:px-0" : ""
            }`}
            onClick={() => setMobileOpen(false)}
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/20 text-sidebar-primary-foreground">
              <Activity size={14} aria-hidden="true" />
            </span>
            <span
              className={`min-w-0 flex-1 ${collapsed ? "md:hidden" : ""}`}
            >
              <span className="block truncate text-[13px] font-semibold leading-4">
                HD Predictive
              </span>
              <span className="mt-0.5 block truncate text-[11px] leading-4 text-sidebar-accent-foreground/80">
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
          className={`min-h-0 flex-1 overflow-y-auto overscroll-contain scrollbar-hidden px-3 pb-2 ${
            collapsed ? "md:px-2" : ""
          }`}
        >
          {navigationSections.map((section, index) => (
            <section
              key={section.label}
              className={
                index > 0
                  ? "mt-2 border-t border-sidebar-border/60 pt-2"
                  : ""
              }
            >
              <h2
                className={`mb-1 px-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-sidebar-foreground/55 ${
                  collapsed ? "md:hidden" : ""
                }`}
              >
                {section.label}
              </h2>
              <ul className="space-y-0.5">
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
                        className={`relative flex h-8 items-center gap-2.5 rounded-lg px-2.5 text-[13px] font-medium transition-[color,background-color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-ring ${
                          collapsed
                            ? "md:justify-center md:gap-0 md:px-0"
                            : ""
                        } ${
                          isActive
                            ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-card"
                            : "text-sidebar-foreground/80 hover:bg-sidebar-accent/70 hover:text-sidebar-foreground"
                        }`}
                      >
                        {isActive && (
                          <span
                            className="absolute -left-3 h-4 w-0.5 rounded-r-full bg-white md:-left-2"
                            aria-hidden="true"
                          />
                        )}
                        <Icon
                          size={16}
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
      </aside>
    </>
  );
}
