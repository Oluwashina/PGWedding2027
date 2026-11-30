import { useEffect, useState } from "react";
import { wedding } from "../content";

function diff(target: number) {
  const ms = Math.max(0, target - Date.now());
  const s = Math.floor(ms / 1000);
  return {
    done: ms === 0,
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

export default function Countdown() {
  const target = wedding.dateISO ? new Date(wedding.dateISO).getTime() : null;
  const [t, setT] = useState(() => (target ? diff(target) : null));

  useEffect(() => {
    if (!target) return;
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  if (!target || !t) {
    return (
      <div className="save-date">
        <span className="save-date__dot" />
        Save the date · {wedding.dateLabel}
      </div>
    );
  }

  if (t.done) return <div className="save-date">The day is here — see you there</div>;

  const cells = [
    { v: t.days, l: "Days" },
    { v: t.hours, l: "Hours" },
    { v: t.minutes, l: "Minutes" },
    { v: t.seconds, l: "Seconds" },
  ];

  return (
    <div className="countdown" role="timer" aria-label="Countdown to the wedding">
      {cells.map((c) => (
        <div key={c.l} className="countdown__cell">
          <strong>{String(c.v).padStart(2, "0")}</strong>
          <span>{c.l}</span>
        </div>
      ))}
    </div>
  );
}
