"use client";

import { useEffect, useRef } from "react";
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
export function SiteAnalytics() {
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
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
      />
    </noscript>
  );
}
