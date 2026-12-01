"use client";

import { useSyncExternalStore } from "react";

// A single minute-aligned ticker shared by every subscriber. The snapshot is
// cached so repeated getSnapshot() calls inside one render agree with each
// other, which useSyncExternalStore requires.
let snapshot = Date.now();
let timer: ReturnType<typeof setTimeout> | null = null;
const listeners = new Set<() => void>();

function scheduleTick() {
  const msToNextMinute = 60_000 - (Date.now() % 60_000);
  timer = setTimeout(() => {
    snapshot = Date.now();
    listeners.forEach((listener) => listener());
    scheduleTick();
  }, msToNextMinute + 50);
}

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  if (!timer) {
    snapshot = Date.now();
    scheduleTick();
  }
  return () => {
    listeners.delete(onStoreChange);
    if (listeners.size === 0 && timer) {
      clearTimeout(timer);
      timer = null;
    }
  };
}

const weekdayFormat = new Intl.DateTimeFormat("en-GB", { weekday: "long" });
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
});
const shortWeekdayFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
});
const shortDateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
});
const timeFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export default function Clock() {
  // getServerSnapshot returns null, so the prerendered HTML carries no date and
  // the clock can never disagree with the server on hydration.
  const now = useSyncExternalStore(
    subscribe,
    () => snapshot,
    () => null,
  );

  if (now === null) return null;

  const date = new Date(now);
  const day = `${weekdayFormat.format(date)}, ${dateFormat.format(date)}`;
  const shortDay = `${shortWeekdayFormat.format(date)}, ${shortDateFormat.format(date)}`;
  const time = timeFormat.format(date);

  // The date shortens, then drops away, as the bar runs out of room. 1120px is
  // the width at which the full line still leaves the name and the nav equal
  // columns, so the clock sits dead centre; below it the shorter forms keep
  // clear of the nav, and under 360px nothing fits beside the menu button.
  return (
    <time
      dateTime={date.toISOString()}
      className="hidden font-sans text-[13px] tracking-wide text-muted tabular-nums whitespace-nowrap min-[360px]:block"
    >
      <span className="hidden min-[1120px]:inline">{day} · </span>
      <span className="hidden lg:max-[1119px]:inline">{shortDay} · </span>
      {time}
    </time>
  );
}
