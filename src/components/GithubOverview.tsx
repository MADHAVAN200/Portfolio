import Dropdown from "./Dropdown";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  getCalendar, getCommits, getRepositories,
  type Calendar, type Day, type Month, type Repository,
} from "../lib/githubActivity";

const months = Array.from({ length: 12 }, (_, i) =>
  new Date(2000, i, 1).toLocaleString("en-US", { month: "long" }));
const levels = [
  "bg-[#ebedf0] dark:bg-[#161b22]", "bg-[#9be9a8] dark:bg-[#0e4429]",
  "bg-[#40c463] dark:bg-[#006d32]", "bg-[#30a14e] dark:bg-[#26a641]",
  "bg-[#216e39] dark:bg-[#39d353]",
];
const repositoryName = (fullName: string) => fullName.split("/").pop();
const link = "text-blue-700 dark:text-blue-400 hover:underline underline-offset-2";
const dayLabel = (key: string) => new Date(key + "T12:00:00").toLocaleDateString("en-US", {
  month: "long", day: "numeric", year: "numeric",
});
const plural = (n: number, noun: string) => n.toLocaleString("en-US") + " " + noun + (n === 1 ? "" : "s");

// A static Vite preview has no Express routes. Use the same public sources there.
async function request<T>(query: string, direct: () => Promise<T>): Promise<T> {
  const response = await fetch("/api/github" + query, { signal: AbortSignal.timeout(20000) });
  if (response.status === 404 || response.headers.get("content-type")?.includes("text/html")) return direct();
  if (!response.ok) throw new Error("GitHub unavailable");
  return response.json();
}

function useActivity<T>(key: string, load: (key: string) => Promise<T>) {
  const cache = useRef(new Map<string, { data: T; expires: number }>());
  const [failed, setFailed] = useState("");
  const [version, update] = useState(0);
  const [result, setResult] = useState<{ key: string; data: T }>();
  useEffect(() => {
    if (!key) return;
    let active = true;
    setFailed("");
    const hit = cache.current.get(key);
    if (hit && hit.expires > Date.now()) {
      setResult({ key, data: hit.data });
      return;
    }
    load(key).then(data => {
      cache.current.set(key, { data, expires: Date.now() + 300000 });
      if (active) setResult({ key, data });
    }).catch(() => { if (active) setFailed(key); });
    return () => { active = false; };
  }, [key, load, version]);
  return { data: result?.key === key ? result.data : undefined, error: !!key && failed === key, retry: () => update(v => v + 1) };
}

const calendarRequest = () => request<Calendar>("", getCalendar);
const repoRequest = () => request<Repository[]>("?repos=1", getRepositories);
const monthRequest = (month: string) => request<Month>("?month=" + month, () => getCommits(month));

function Unavailable({ label, retry }: { label: string; retry: () => void }) {
  return <p role="status" className="py-3 text-sm">{label} unavailable. <button className={link} onClick={retry}>Try again</button></p>;
}

function monthsPerRow() {
  if (window.matchMedia("(min-width: 1024px)").matches) return 12;
  if (window.matchMedia("(min-width: 600px)").matches) return 6;
  return 3;
}

function YearGrid({ year, days, selected, select }: {
  year: string; days: Day[]; selected: string; select: (date: string) => void;
}) {
  const grid = useRef<HTMLDivElement>(null);
  const [span, setSpan] = useState(monthsPerRow);
  const [hover, setHover] = useState("");
  const [focusDate, setFocusDate] = useState("");
  const today = new Date().toLocaleDateString("sv-SE");
  const lookup = useMemo(() => new Map(days.map(day => [day.date, day])), [days]);
  const last = days.filter(day => day.date <= today).at(-1)?.date;
  const describe = (date: string) => {
    const day = lookup.get(date);
    return dayLabel(date) + " · " + (day ? plural(day.count, "contribution") : "Unavailable");
  };

  useEffect(() => {
    const resize = () => setSpan(monthsPerRow());
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  useEffect(() => {
    setHover("");
    setFocusDate(selected || last || "");
  }, [selected, last]);

  // Keep Sunday at the top of every strip, including partial weeks at month boundaries.
  const strips = useMemo(() => {
    const start = (month: number) => Date.UTC(Number(year), month, 1);
    const dayMs = 86400000;
    return Array.from({ length: 12 / span }, (_, index) => {
      const month = index * span;
      const first = start(month);
      const offset = new Date(first).getUTCDay();
      const length = (start(month + span) - first) / dayMs;
      const dates = Array.from({ length }, (_, i) =>
        new Date(first + i * dayMs).toISOString().slice(0, 10));
      const labels = months.slice(month, month + span).map((name, i) => ({
        name, column: 2 + Math.floor(((start(month + i) - first) / dayMs + offset) / 7),
      }));
      return { dates, labels, offset, columns: Math.ceil((length + offset) / 7) };
    });
  }, [year, span]);
  const columns = Math.max(...strips.map(strip => strip.columns));
  const active = selected || hover;

  return (
    <div ref={grid}>
      <div className="space-y-4 sm:space-y-5">
        {strips.map(({ dates, offset, labels }) => (
          <div key={dates[0]} className="grid items-center gap-[3px] text-[10px] sm:text-xs text-gray-600 dark:text-gray-400"
            style={{ gridTemplateColumns: "2rem repeat(" + columns + ",minmax(0,1fr))" }}>
            {labels.map(({ name, column }) => (
              <span key={name} className="font-medium pb-0.5" style={{ gridRow: 1, gridColumn: column + " / span 2" }}>
                {name.slice(0, 3)}
              </span>
            ))}
            {["Mon", "Wed", "Fri"].map((label, i) => (
              <span key={label} className="leading-none" style={{ gridColumn: 1, gridRow: i * 2 + 3 }}>{label}</span>
            ))}
            {dates.map((date, i) => {
              const day = lookup.get(date);
              const future = date > today;
              const position = offset + i;
              return (
                <button key={date} data-date={date} disabled={future || !day}
                  aria-label={future ? dayLabel(date) : describe(date)}
                  title={future ? undefined : describe(date)}
                  aria-pressed={selected === date} tabIndex={date === (focusDate || last) ? 0 : -1}
                  style={{ gridRow: position % 7 + 2, gridColumn: Math.floor(position / 7) + 2 }}
                  className={`aspect-square w-full rounded-[3px] outline-offset-1 enabled:cursor-pointer enabled:hover:outline-2 focus-visible:outline-2 aria-pressed:outline-2 outline-blue-600 dark:outline-blue-400 ${future ? "invisible" : levels[day?.level ?? 0]}`}
                  onMouseEnter={() => setHover(date)} onMouseLeave={() => setHover("")}
                  onFocus={() => { setFocusDate(date); setHover(date); }} onBlur={() => setHover("")}
                  onClick={() => select(date)}
                  onKeyDown={event => {
                    const steps: Record<string, number> = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 };
                    const step = steps[event.key];
                    if (!step) return;
                    event.preventDefault();
                    const next = new Date(Date.parse(date) + step * 86400000).toISOString().slice(0, 10);
                    grid.current?.querySelector<HTMLButtonElement>('[data-date="' + next + '"]')?.focus();
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 mt-4 text-[11px] sm:text-xs text-gray-600 dark:text-gray-400">
        <span>{active ? describe(active) : "January – December " + year}</span>
        <div className="flex items-center gap-1">Less {levels.map(color => <span key={color} className={"w-3 h-3 rounded-[3px] " + color} />)} More</div>
      </div>
    </div>
  );
}

function Activity({ calendar }: { calendar: Calendar }) {
  const years = Object.keys(calendar.total).sort().reverse();
  const [year, setYear] = useState(years[0]);
  const [selection, setSelection] = useState("");
  const today = new Date().toLocaleDateString("sv-SE");
  const days = useMemo(() => calendar.contributions.filter(d => d.date.startsWith(year + "-"))
    .sort((a, b) => a.date.localeCompare(b.date)), [year, calendar]);
  const latest = days.filter(d => d.date <= today && d.count > 0).at(-1);
  const period = selection || (latest?.date ?? days.filter(d => d.date <= today).at(-1)?.date ?? year + "-01").slice(0, 7);
  const month = period.slice(0, 7);
  const daily = period.length === 10;
  const commits = useActivity(month, monthRequest);
  const repos = useActivity("repos", repoRequest);
  const changes = commits.data?.commits.filter(item => item.date.startsWith(period)) ?? [];
  const created = repos.data?.filter(repo => repo.created.startsWith(period)) ?? [];
  const groups = new Map<string, typeof changes>();
  for (const change of changes) {
    if (!groups.has(change.repo)) groups.set(change.repo, []);
    groups.get(change.repo)!.push(change);
  }
  const sorted = [...groups].sort((a, b) => b[1].length - a[1].length);
  const monthName = months[Number(month.slice(5)) - 1];
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const detailPanel = useRef<HTMLDivElement>(null);
  const selectDay = (date: string) => {
    setSelection(date);
    const panel = detailPanel.current;
    if (panel && panel.getBoundingClientRect().top > window.innerHeight - 240) {
      panel.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  };
  const card = "min-w-0 rounded-xl border border-gray-200/70 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/50 shadow-md p-3 sm:p-6 lg:p-8";
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2" role="group" aria-label="Contribution year">
        {years.map(y => (
          <button key={y} aria-pressed={year === y} onClick={() => { setYear(y); setSelection(""); }}
            className="rounded-full min-h-10 px-3.5 sm:px-5 text-xs font-semibold border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-600 dark:text-zinc-300 hover:border-gray-400 aria-pressed:bg-gray-950 aria-pressed:text-white aria-pressed:border-gray-950 dark:aria-pressed:bg-white dark:aria-pressed:text-gray-950 dark:aria-pressed:border-white">
            {y}
          </button>
        ))}
      </div>

      <div className={card}>
        <h3 className="text-sm sm:text-lg font-semibold mb-4">{plural(calendar.total[year], "contribution")} in {year}</h3>
        <YearGrid year={year} days={days} selected={daily ? period : ""} select={selectDay} />
      </div>

      <div ref={detailPanel} className={card + " scroll-mt-24"}>
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pb-3 border-b border-gray-200/70 dark:border-zinc-800">
          <h3 className="text-base sm:text-lg font-semibold">{daily ? dayLabel(period) : monthName + " " + year}</h3>
          {daily ? <button className={link + " text-xs sm:text-sm min-h-10"} onClick={() => setSelection(month)} aria-label={"View all of " + monthName}><span className="sm:hidden">All days</span><span className="hidden sm:inline">View all of {monthName}</span></button> :
            <Dropdown label="Activity month" value={month} onChange={setSelection}
              options={months.map((name, i) => {
                const value = year + "-" + String(i + 1).padStart(2, "0");
                return { value, label: name, disabled: value > today.slice(0, 7) };
              })}
            />}
        </div>
        <div aria-live="polite" className="text-xs sm:text-sm pt-4">
          {commits.error ? <Unavailable label="Public commits" retry={commits.retry} /> : !commits.data ?
            <p>Loading public commits…</p> : <>
              <h4 className="font-medium mb-2">{changes.length ? plural(changes.length, "public commit") + " in " + groups.size + (groups.size === 1 ? " repository" : " repositories") : "No public commits found"}</h4>
              {commits.data.incomplete && <p>GitHub returned partial results for this month.</p>}
              {sorted.map(([repo, items], index) => {
                const key = period + repo;
                const open = expanded[key] ?? daily;
                return (
                  <div key={key}>
                    <button type="button" aria-expanded={open} aria-controls={"commit-group-" + index}
                      onClick={() => setExpanded(prev => ({ ...prev, [key]: !open }))}
                      className="group w-full text-left grid grid-cols-[12px_minmax(0,1fr)_auto] sm:grid-cols-[12px_minmax(0,1fr)_7rem_9rem] gap-x-2 sm:gap-x-4 items-center min-h-11 py-2 cursor-pointer">
                      <span aria-hidden="true" className="w-2 h-2 border-r-2 border-b-2 border-gray-500 -rotate-45 group-aria-expanded:rotate-45" />
                      <span className="font-medium text-blue-700 dark:text-blue-400 [overflow-wrap:anywhere]">{repositoryName(repo)}</span>
                      <span className="text-gray-600 dark:text-gray-400 text-right tabular-nums">{plural(items.length, "commit")}</span>
                      <span aria-hidden="true" className="hidden sm:block bg-gray-100 dark:bg-zinc-800 rounded-full">
                        <span className="block rounded-full h-1.5 bg-green-600 dark:bg-green-400" style={{ width: (100 * items.length / sorted[0][1].length) + "%" }} />
                      </span>
                    </button>
                    <ul hidden={!open} id={"commit-group-" + index} className="ml-1 sm:ml-1.5 pl-4 sm:pl-6 border-l border-gray-200 dark:border-zinc-700 divide-y divide-gray-100 dark:divide-zinc-800">
                      {items.map(item => (
                        <li key={item.sha}>
                          <a href={"https://github.com/" + repo + "/commit/" + item.sha} target="_blank" rel="noopener noreferrer"
                            className="grid sm:grid-cols-[minmax(0,1fr)_auto] gap-1 sm:gap-5 sm:items-baseline py-3 leading-relaxed hover:underline">
                            <span className="[overflow-wrap:anywhere]">{item.title || item.sha}</span>
                            <span className={link + " tabular-nums"}>{daily ? "" : item.date.slice(5) + " · "}{item.sha.slice(0, 7)}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </>}
          {repos.error ? <Unavailable label="Repository activity" retry={repos.retry} /> : created.length > 0 && (
            <div className="mt-4 border-t border-gray-200/70 dark:border-zinc-800 pt-4">
              <h4 className="font-medium mb-2">Created {created.length} {created.length === 1 ? "repository" : "repositories"}</h4>
              {created.map(repo => (
                <p key={repo.name} className="grid sm:grid-cols-[minmax(0,1fr)_auto] gap-1.5 sm:gap-4 py-2">
                  <a className={link + " [overflow-wrap:anywhere]"} href={"https://github.com/" + repo.name} target="_blank" rel="noopener noreferrer">{repositoryName(repo.name)}</a>
                  <span className="text-gray-600 dark:text-gray-400">{[repo.language, dayLabel(repo.created)].filter(Boolean).join(" · ")}</span>
                </p>
              ))}
            </div>
          )}
        </div>
        <p className="mt-5 text-[11px] sm:text-xs leading-relaxed text-gray-600 dark:text-gray-400">
          The calendar can include private contributions, issues, reviews and pull requests. Only public commits appear here, grouped by author date.
        </p>
      </div>
    </div>
  );
}

export default function GithubOverview() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current || !("IntersectionObserver" in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { rootMargin: "900px 0px" });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const calendar = useActivity(visible ? "calendar" : "", calendarRequest);
  return (
    <section id="github" ref={ref} className="py-10 sm:py-14 md:py-20 lg:py-24 bg-gradient-to-b from-white via-slate-50 to-white dark:from-[#06070c] dark:via-[#080912] dark:to-[#06070c] text-gray-900 dark:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[860px] sm:min-h-[650px]">
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-10">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight font-display">GitHub activity</h2>
          <p className="mt-2 sm:mt-3 text-xs sm:text-base text-gray-600 dark:text-gray-400">
            Select a day to see my public commits.
          </p>
        </div>
        {calendar.error ? <Unavailable label="Contribution calendar" retry={calendar.retry} /> :
          calendar.data ? <Activity calendar={calendar.data} /> : <p role="status">Loading contributions…</p>}
      </div>
    </section>
  );
}
