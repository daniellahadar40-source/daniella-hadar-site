"use client";

import { useRef, useState } from "react";

type PixelQueue = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push?: PixelQueue;
  loaded: boolean;
  version: string;
};

type PixelWindow = Window & { fbq?: PixelQueue; _fbq?: PixelQueue };

export default function PixelTest({ pixelId }: { pixelId: string }) {
  const started = useRef(false);
  const [status, setStatus] = useState("");

  function testPixel() {
    if (started.current) return;

    // Only an isolated, manually opened, neutral document can run the test.
    if (location.pathname.replace(/\/$/, "") !== "/pixel-preview" ||
        location.search || location.hash || document.referrer) {
      setStatus("פתחו את כתובת דף הבדיקה ישירות בלשונית חדשה, בלי פרמטרים או הפניה.");
      return;
    }

    const w = window as PixelWindow;
    if (w.fbq || w._fbq) {
      setStatus("כבר קיים פיקסל במסמך זה. לא בוצעה טעינה כפולה.");
      return;
    }

    started.current = true;
    setStatus("טוען את הפיקסל לבדיקה חד פעמית…");

    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
      else fbq.queue.push(args);
    } as PixelQueue;
    fbq.queue = [];
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    w.fbq = w._fbq = fbq;

    // No advanced matching, automatic event configuration, user properties,
    // health-related data, custom event parameters, or noscript fallback.
    fbq("set", "autoConfig", false, pixelId);
    fbq("init", pixelId);
    fbq("trackSingle", pixelId, "PageView");

    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    script.onload = () => setStatus("קוד הפיקסל נטען. יש לאמת קבלת PageView במנהל האירועים של Meta.");
    script.onerror = () => setStatus("טעינת הפיקסל נכשלה. בדקו את הגדרות הדפדפן לפני ניסיון נוסף.");
    document.head.appendChild(script);
  }

  return (
    <main style={{ maxWidth: 600, margin: "auto" }}>
      <h1>בדיקת חיבור פיקסל</h1>
      <p>דף טכני לבדיקת מנהל האתר בלבד. הוא אינו אוסף מידע רפואי או פרטי טפסים.</p>
      <p>בלחיצה על הכפתור ייטען כלי המדידה של Meta ויתבקש אירוע צפייה חד-פעמי בדף זה. Meta עשויה לקבל מזהי דפדפן, כתובת IP וכתובת דף הבדיקה. אפשר לסגור את הדף בלי להפעיל דבר.</p>
      <button type="button" onClick={testPixel} disabled={started.current}
        style={{ padding: "0.8rem 1rem", cursor: "pointer" }}>
        אני מסכימ/ה לשלוח אירוע בדיקה ל-Meta
      </button>
      <p role="status" aria-live="polite">{status}</p>
    </main>
  );
}
