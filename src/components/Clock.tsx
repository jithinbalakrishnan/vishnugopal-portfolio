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

  // Each threshold is the width at which that form still leaves the name and
  // the nav equal columns, so the clock sits on the true centre instead of
  // drifting towards the name. Between 768px and 1150px the four-tab nav is
  // too wide for that, and under 360px nothing fits beside the menu button, so
  // the clock steps aside entirely rather than sit visibly off-centre. All of
  // these numbers follow the width of the nav — adding a tab moves them.
  return (
    <time
      dateTime={date.toISOString()}
      className="hidden font-sans text-[13px] tracking-wide text-muted tabular-nums whitespace-nowrap min-[360px]:max-[767px]:block min-[1150px]:block"
    >
      <span className="hidden min-[1300px]:inline">{day} · </span>
      <span className="hidden min-[1230px]:max-[1299px]:inline">{shortDay} · </span>
      {time}
    </time>
  );
}
