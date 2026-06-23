import { useEffect, useRef } from "react";

const DEFAULT_BACKEND_URL = "https://YOUR_RENDER_BACKEND_URL";
const BACKEND_BASE = import.meta.env.VITE_RENDER_BACKEND_URL || DEFAULT_BACKEND_URL;
const PING_URL = `${BACKEND_BASE.replace(/\/$/, "")}/api/ping`;
const isDev = import.meta.env.DEV;

async function warmBackend() {
  try {
    const response = await fetch(PING_URL, {
      method: "GET",
      cache: "no-store",
    });

    if (isDev) {
      console.log(
        `[BackendWarmup] pinged ${PING_URL} — status: ${response.status}`
      );
    }
  } catch (error) {
    if (isDev) {
      console.warn("[BackendWarmup] ping failed", error);
    }
  }
}

export function BackendWarmup({ triggerId = "" }) {
  const observer = useRef(null);
  const hasRetriedOnScroll = useRef(false);

  useEffect(() => {
    const hasValidUrl = BACKEND_BASE !== DEFAULT_BACKEND_URL;

    if (!hasValidUrl && isDev) {
      console.warn(
        "[BackendWarmup] VITE_RENDER_BACKEND_URL is not set. Replace the placeholder with your Render backend URL."
      );
    }

    void warmBackend();

    if (!triggerId || typeof IntersectionObserver !== "function") {
      return;
    }

    const target = document.getElementById(triggerId);
    if (!target) {
      if (isDev) {
        console.warn(
          `[BackendWarmup] target element with id="${triggerId}" not found. Skipping scroll-triggered warmup.`
        );
      }
      return;
    }

    observer.current = new IntersectionObserver(
      (entries, instance) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasRetriedOnScroll.current) {
          return;
        }

        hasRetriedOnScroll.current = true;
        instance.disconnect();
        void warmBackend();
      },
      {
        rootMargin: "200px",
        threshold: 0.2,
      }
    );

    observer.current.observe(target);
    return () => {
      observer.current?.disconnect();
    };
  }, [triggerId]);

  return null;
}
