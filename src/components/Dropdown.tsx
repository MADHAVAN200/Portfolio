import { useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";

type Option = { value: string; label: string; detail?: string; disabled?: boolean };

interface DropdownProps {
  label: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
  className?: string;
}

export default function Dropdown({ label, value, options, onChange, className = "" }: DropdownProps) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  const open = active >= 0;
  const selected = options.findIndex(option => option.value === value);

  // Portaling keeps the list clear of animated sections with clipped backgrounds.
  useLayoutEffect(() => {
    const button = trigger.current;
    const list = menu.current;
    if (!open || !button || !list) return;

    const position = () => {
      const rect = button.getBoundingClientRect();
      const top = (document.getElementById("main-navbar")?.getBoundingClientRect().bottom ?? 0) + 8;
      const bottom = window.innerHeight - 8;
      if (!rect.width || rect.bottom <= top || rect.top >= bottom) {
        setActive(-1);
        return;
      }
      const below = bottom - rect.bottom - 6;
      const above = rect.top - top - 6;
      const flip = below < Math.min(300, list.scrollHeight) && above > below;
      const width = Math.min(Math.max(170, rect.width), window.innerWidth - 24);
      Object.assign(list.style, {
        width: width + "px",
        left: Math.max(12, Math.min(rect.right - width, window.innerWidth - width - 12)) + "px",
        maxHeight: Math.min(300, flip ? above : below) + "px",
        top: flip ? "auto" : rect.bottom + 6 + "px",
        bottom: flip ? window.innerHeight - rect.top + 6 + "px" : "auto",
      });
    };
    const outside = (event: Event) => {
      if (!button.contains(event.target as Node) && !list.contains(event.target as Node)) setActive(-1);
    };
    position();
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (open) menu.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  function choose(index: number) {
    const option = options[index];
    if (!option || option.disabled) return;
    setActive(-1);
    onChange(option.value);
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <button type="button" ref={trigger} role="combobox" aria-label={label}
        aria-expanded={open} aria-controls={open ? id : undefined}
        aria-activedescendant={open ? id + "-" + active : undefined}
        onClick={() => setActive(open ? -1 : selected)}
        onKeyDown={event => {
          const key = event.key;
          if (key === "Tab") { setActive(-1); return; }
          if (key === "Escape") { setActive(-1); return; }
          if (key === "Enter" || key === " ") {
            event.preventDefault();
            if (open) choose(active);
            else setActive(selected);
            return;
          }
          const enabled = options.map((o, i) => o.disabled ? -1 : i).filter(i => i >= 0);
          const current = enabled.indexOf(open ? active : selected);
          let next: number | undefined;
          if (key === "Home") next = enabled[0];
          else if (key === "End") next = enabled.at(-1);
          else if (key === "ArrowDown") next = enabled[Math.min(current + 1, enabled.length - 1)];
          else if (key === "ArrowUp") next = enabled[Math.max(current - 1, 0)];
          else if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
            next = [...enabled.slice(current + 1), ...enabled.slice(0, current + 1)]
              .find(i => options[i].label.toLowerCase().startsWith(key.toLowerCase()));
          }
          if (next !== undefined) { event.preventDefault(); setActive(next); }
        }}
        className={`flex items-center justify-between gap-3 text-left min-h-11 px-3 py-2 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-xl text-xs sm:text-sm text-gray-900 dark:text-white cursor-pointer focus-visible:outline-blue-500 aria-expanded:border-blue-500 ${className}`}>
        <span className="min-w-0 [overflow-wrap:anywhere]">
          {options[selected]?.detail && <span className="block text-[10px] text-gray-500 dark:text-zinc-400 mb-0.5">{options[selected].detail}</span>}
          {options[selected]?.label}
        </span>
        <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && createPortal(
        <div ref={menu} id={id} role="listbox" aria-label={label}
          className="fixed z-[150] p-1 rounded-xl overflow-y-auto overscroll-contain border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-gray-900 dark:text-white shadow-lg">
          {options.map((option, index) => (
            <div key={option.value} id={id + "-" + index} role="option"
              aria-disabled={option.disabled} aria-selected={index === selected}
              onMouseDown={e => e.preventDefault()} onClick={() => choose(index)}
              className={`flex items-center justify-between gap-2 min-h-11 rounded-lg px-3 py-2 cursor-pointer text-xs sm:text-sm hover:bg-gray-100 dark:hover:bg-zinc-800 aria-disabled:opacity-40 aria-disabled:cursor-default aria-selected:text-blue-700 dark:aria-selected:text-blue-400 ${active === index ? "bg-blue-50 dark:bg-blue-950/60" : ""}`}>
              <span className="min-w-0 [overflow-wrap:anywhere]">
                {option.detail && <span className="block text-[10px] opacity-80">{option.detail}</span>}
                {option.label}
              </span>
              {index === selected && <Check className="w-4 h-4 shrink-0" />}
            </div>
          ))}
        </div>, document.body)}
    </>
  );
}
