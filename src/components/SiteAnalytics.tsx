"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const GTM_ID = "GTM-N8F2BQ4";
const GA_ID = "G-W5JP198XEE";
const localPreview = process.env.NEXT_PUBLIC_LOCAL_PREVIEW === "true";

// Public review pages do not participate in campaign measurement.
const EXCLUDED_PATHS = ["/campaigns/workflow-pilot-a", "/campaigns/workflow-pilot-b"];

// Real input only. Scripted scrolling does not count, so crawlers that render
// the page without a person behind them are not measured.
const HUMAN_EVENTS = ["pointerdown", "pointermove", "touchstart", "keydown", "wheel"] as const;

/* eslint-disable @typescript-eslint/no-explicit-any */
const win = () => window as any;

function addScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

const CONSENT_KEY = "dd_consent";
type Consent = "granted" | "denied";

function readConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function saveConsent(v: Consent) {
  try {
    window.localStorage.setItem(CONSENT_KEY, v);
  } catch {
    /* private mode: the choice lasts for this page only */
  }
}

const GRANTED = {
  analytics_storage: "granted",
  ad_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "granted",
};

function applyConsent(v: Consent) {
  const w = win();
  if (!w.gtag) return;
  if (v === "granted") w.gtag("consent", "update", GRANTED);
}

function sendEvent(name: string, params?: Record<string, unknown>) {
  const w = win();
  if (w.gtag) w.gtag("event", name, params);
}

/**
 * Loads Google Tag Manager and GA4 after the first real user input.
 *
 * Why: most "visits" were automated page loads with no input at all, which
 * made the reports unreadable. Loading on first input keeps people, drops
 * bots, and takes the tag scripts out of the initial page load.
 *
 * It also sends what the default tag missed on this site:
 * - page_view on client-side route changes
 * - scroll_50 and engaged_15s per page, so engagement time is recorded
 */
export function SiteAnalytics({ lang = "en" }: { lang?: "en" | "de" }) {
  const pathname = usePathname() ?? "";
  const loaded = useRef(false);

  // Load the tags on first real input.
  useEffect(() => {
    if (localPreview) return;
    if (EXCLUDED_PATHS.includes(window.location.pathname)) return;
    if (navigator.webdriver) return;

    const onCalendly = (e: MessageEvent) => {
      if (e.origin === "https://calendly.com" && e.data && e.data.event === "calendly.event_scheduled") {
        sendEvent("book_call", { method: "calendly" });
      }
    };

    const load = (e: Event) => {
      if (loaded.current || !e.isTrusted) return;
      loaded.current = true;
      HUMAN_EVENTS.forEach((name) => window.removeEventListener(name, load));

      const w = win();
      w.dataLayer = w.dataLayer || [];
      w.gtag = function gtag() {
        // gtag.js expects the arguments object itself
        // eslint-disable-next-line prefer-rest-params
        w.dataLayer.push(arguments);
      };
      // Consent mode: nothing is stored until the visitor accepts.
      w.gtag("consent", "default", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        wait_for_update: 500,
      });
      const stored = readConsent();
      if (stored) applyConsent(stored);
      w.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
      w.gtag("js", new Date());
      // Fixed here because gtag.js may finish loading after a route change.
      w.gtag("config", GA_ID, {
        page_location: window.location.href,
        page_title: document.title,
        page_referrer: document.referrer,
      });

      addScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`);
      addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
      window.addEventListener("message", onCalendly);
    };

    HUMAN_EVENTS.forEach((name) => window.addEventListener(name, load, { passive: true }));
    return () => {
      HUMAN_EVENTS.forEach((name) => window.removeEventListener(name, load));
      window.removeEventListener("message", onCalendly);
    };
  }, []);

  // page_view on client-side navigation. The first page is sent by config;
  // this effect does nothing until the tags are loaded.
  useEffect(() => {
    if (!loaded.current) return;
    if (EXCLUDED_PATHS.includes(pathname)) return;
    // Wait for Next.js to set the new <title>.
    const t = window.setTimeout(() => {
      sendEvent("page_view", {
        page_location: window.location.href,
        page_title: document.title,
      });
    }, 400);
    return () => window.clearTimeout(t);
  }, [pathname]);

  // Per page: 15 seconds of visible time, and 50% scroll depth.
  useEffect(() => {
    if (localPreview) return;
    let visibleMs = 0;
    let last = Date.now();
    let sentTime = false;
    let sentScroll = false;

    const tick = window.setInterval(() => {
      const now = Date.now();
      if (document.visibilityState === "visible") visibleMs += now - last;
      last = now;
      if (!sentTime && visibleMs >= 15000 && loaded.current) {
        sentTime = true;
        sendEvent("engaged_15s", { page_path: pathname });
      }
      if (sentTime) window.clearInterval(tick);
    }, 1000);

    const onScroll = () => {
      if (sentScroll || !loaded.current) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      if (window.scrollY / max >= 0.5) {
        sentScroll = true;
        sendEvent("scroll_50", { page_path: pathname });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.clearInterval(tick);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  if (localPreview || EXCLUDED_PATHS.includes(pathname)) return null;
  return (
    <>
    <ConsentBanner lang={lang} />
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
      />
    </noscript>
    </>
  );
}

const TEXT = {
  en: {
    body: "We use cookies to see which pages help visitors. Nothing is stored until you agree.",
    accept: "Accept",
    reject: "Only necessary",
    more: "Privacy",
    href: "/privacy",
  },
  de: {
    body: "Wir nutzen Cookies, um zu sehen, welche Seiten Besuchern helfen. Ohne Ihre Zustimmung wird nichts gespeichert.",
    accept: "Akzeptieren",
    reject: "Nur notwendige",
    more: "Datenschutz",
    href: "/de/datenschutz",
  },
};

function ConsentBanner({ lang }: { lang: "en" | "de" }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!readConsent()) setOpen(true);
  }, []);
  if (!open) return null;
  const t = TEXT[lang];
  const choose = (v: Consent) => {
    saveConsent(v);
    applyConsent(v);
    setOpen(false);
  };
  return (
    <div
      role="dialog"
      aria-label={t.more}
      style={{
        position: "fixed",
        left: 16,
        right: 16,
        bottom: 16,
        zIndex: 60,
        maxWidth: 560,
        margin: "0 auto",
        background: "#1e1b4b",
        color: "#fff",
        borderRadius: 16,
        padding: "14px 16px",
        border: "1px solid rgba(255,255,255,0.18)",
        boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
        fontSize: 14,
        lineHeight: 1.45,
      }}
    >
      <p style={{ margin: 0 }}>
        {t.body}{" "}
        <a href={t.href} style={{ color: "#7dd3fc", textDecoration: "underline" }}>
          {t.more}
        </a>
      </p>
      <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
        <button
          type="button"
          onClick={() => choose("granted")}
          style={{ background: "#5eead4", color: "#0f172a", border: 0, borderRadius: 10, padding: "9px 16px", fontWeight: 600, cursor: "pointer", fontSize: 14 }}
        >
          {t.accept}
        </button>
        <button
          type="button"
          onClick={() => choose("denied")}
          style={{ background: "transparent", color: "#fff", border: "1px solid rgba(255,255,255,0.4)", borderRadius: 10, padding: "9px 16px", cursor: "pointer", fontSize: 14 }}
        >
          {t.reject}
        </button>
      </div>
    </div>
  );
}
