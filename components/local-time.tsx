"use client";

import { useEffect, useState } from "react";

/** Live local time for a time zone. Renders a placeholder first so server and client markup match. */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 20_000);
    return () => clearInterval(id);
  }, [timeZone]);

  return <time suppressHydrationWarning>{time}</time>;
}
