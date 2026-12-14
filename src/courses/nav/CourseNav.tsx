import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { courseNavCopy } from "./copy";
import { useCourse } from "../core/CourseContext";
import { fill, useCopy, useLang } from "../../a11y/i18n";
import { capture } from "../shared/lib/analytics";
import "./course-nav.css";

/* The course sections sidebar: an amber ribbon hanging near the top
   left opens a panel listing the course's stages (Omoship.stageStates).
   A stage unlocks when the one before it is complete; locked stages are
   listed but cannot be opened. Stages with sections of their own, such as
   a task's slides or the build page, expand to link straight to one. */

const tick = (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8.5l3.2 3.2L13 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const padlock = (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <rect x="3.5" y="7" width="9" height="6" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <path d="M5.5 7V5.5a2.5 2.5 0 0 1 5 0V7" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

export default function CourseNav() {
  const copy = useCopy(courseNavCopy);
  const { omoship, progress } = useCourse();
  /* Stage labels and section names are read in this language */
  const lang = useLang();
  const heading = omoship.copy(lang).sidebar;
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const location = useLocation();
  const ribbonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    ribbonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("button, a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const focusables = panelRef.current?.querySelectorAll<HTMLElement>("button, a");
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  /* Before enrolling there is nothing to navigate: the overview stands alone */
  if (location.pathname === omoship.path() && !progress.isEnrolled()) return null;

  /* Progress is read fresh on every render while open, so the list
     always reflects the stored state. */
  const stages = omoship.stageStates(progress).map(({ stage, to, done, unlocked, sections }) => ({
    id: stage.id,
    ...stage.text(lang),
    to,
    done,
    unlocked,
    children: sections,
  }));

  const openPanel = () => {
    capture("course_nav_opened");
    /* The stage for the current page starts expanded */
    const here = stages.find((stage) => stage.children.length > 0 && location.pathname === stage.to);
    setExpanded(here ? here.id : null);
    setOpen(true);
  };

  return (
    <>
      <button
        ref={ribbonRef}
        type="button"
        className="cn-ribbon"
        aria-label={copy.ribbonLabel}
        aria-expanded={open}
        aria-controls="course-nav-panel"
        onClick={() => (open ? setOpen(false) : openPanel())}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
          <path d="M3 5.5h14M3 10h14M3 14.5h9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
      {open && (
        <>
          <div className="cn-backdrop" onClick={close} aria-hidden="true" />
          <aside
            id="course-nav-panel"
            ref={panelRef}
            className="cn-panel"
            role="dialog"
            aria-modal="true"
            aria-label={copy.ribbonLabel}
          >
            <header className="cn-head">
              <div>
                <p className="cn-title">{heading.title}</p>
                <p className="cn-subtitle">{heading.subtitle}</p>
              </div>
              <button type="button" className="cn-close" onClick={close} aria-label={copy.close}>
                <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                  <path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </header>
            <ol className="cn-list">
              {stages.map((stage, i) => {
                const current = location.pathname === stage.to;
                const status = stage.done
                  ? copy.statusDone
                  : stage.unlocked
                    ? copy.statusOpen
                    : copy.statusLocked;
                const isExpanded = expanded === stage.id;
                const expandable = stage.unlocked && stage.children.length > 0;
                const inner = (
                  <>
                    <span className="cn-marker" aria-hidden="true">
                      {stage.done ? tick : stage.unlocked ? String(i + 1) : padlock}
                    </span>
                    <span className="cn-text">
                      <span className="cn-label">{stage.label}</span>
                      <span className="cn-hint">{stage.hint}</span>
                      <span className="visually-hidden">{status}</span>
                    </span>
                  </>
                );
                return (
                  <li key={stage.id}>
                    <div className="cn-rowline">
                      {stage.unlocked ? (
                        <Link
                          className={`cn-row${current ? " is-current" : ""}`}
                          to={stage.to}
                          aria-current={current ? "page" : undefined}
                          onClick={() => {
                            capture("course_nav_stage_opened", { stage: stage.id });
                            setOpen(false);
                          }}
                        >
                          {inner}
                        </Link>
                      ) : (
                        <span className="cn-row is-locked">{inner}</span>
                      )}
                      {expandable && (
                        <button
                          type="button"
                          className={`cn-expand${isExpanded ? " is-open" : ""}`}
                          aria-expanded={isExpanded}
                          aria-label={fill(isExpanded ? copy.collapseTemplate : copy.expandTemplate, {
                            label: stage.label,
                          })}
                          onClick={() => setExpanded(isExpanded ? null : stage.id)}
                        >
                          <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                            <path d="M5 6.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                      )}
                    </div>
                    {expandable && isExpanded && (
                      <ol className="cn-sublist">
                        {stage.children.map((child) => {
                          const childCurrent =
                            `${location.pathname}${location.search}${location.hash}` === child.to;
                          const childStatus = child.done
                            ? copy.statusDone
                            : child.unlocked
                              ? copy.statusOpen
                              : copy.statusLocked;
                          const childInner = (
                            <>
                              <span className="cn-submarker" aria-hidden="true">
                                {child.done ? tick : child.unlocked ? <span className="cn-dot" /> : padlock}
                              </span>
                              <span className="cn-sublabel">{child.label}</span>
                              <span className="visually-hidden">{childStatus}</span>
                            </>
                          );
                          return (
                            <li key={child.id}>
                              {child.unlocked ? (
                                <Link
                                  className={`cn-subrow${childCurrent ? " is-current" : ""}`}
                                  to={child.to}
                                  aria-current={childCurrent ? "page" : undefined}
                                  onClick={() => {
                                    capture("course_nav_section_opened", { stage: stage.id, section: child.id });
                                    setOpen(false);
                                  }}
                                >
                                  {childInner}
                                </Link>
                              ) : (
                                <span className="cn-subrow is-locked">{childInner}</span>
                              )}
                            </li>
                          );
                        })}
                      </ol>
                    )}
                  </li>
                );
              })}
            </ol>
            <footer className="cn-foot">
              <Link className="cn-portal-link" to="/portal" onClick={() => setOpen(false)}>
                {copy.portalLink}
              </Link>
            </footer>
          </aside>
        </>
      )}
    </>
  );
}
