"use client";

import { useEffect } from "react";
import { sendGAEvent } from "@next/third-parties/google";

export default function ClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const link = target?.closest("a");
      if (!link) return;

      const href = link.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) {
        sendGAEvent("event", "click_call");
      } else if (href.includes("wa.me")) {
        sendGAEvent("event", "click_whatsapp");
      }
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}