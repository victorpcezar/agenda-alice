"use client";

import { Capacitor } from "@capacitor/core";
import { useEffect } from "react";

/**
 * Registra o service worker do PWA (uso offline).
 * Fica desligado em desenvolvimento e dentro do app Android (Capacitor), onde o
 * service worker pode atrapalhar a ponte nativa.
 */
export default function RegistrarServiceWorker(): null {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (Capacitor.isNativePlatform()) return;
    if (!("serviceWorker" in navigator)) return;

    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Sem service worker o app continua funcionando normalmente, só sem cache offline.
    });
  }, []);

  return null;
}
