
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  CalendarDays,
  Sparkles,
  Hammer,
  Bug,
  History,
} from "lucide-react";

const CHANGELOGS = [
  {
    version: "v5.0.0",
    date: "2026-07-05",
    changes: [
      {
        text: "Released VINS Digital Experience redesign.",
        type: "update",
      },
      {
        text: "Implemented clean enterprise design system.",
        type: "update",
      },
      {
        text: "Improved performance and page structure.",
        type: "fix",
      },
    ],
  },
  {
    version: "v4.2.0",
    date: "2026-05-20",
    changes: [
      {
        text: "Added article management experience.",
        type: "update",
      },
      {
        text: "Improved portfolio case study layout.",
        type: "update",
      },
    ],
  },
  {
    version: "v3.0.1",
    date: "2026-02-09",
    changes: [
      {
        text: "Fixed responsive issues on mobile devices.",
        type: "fix",
      },
      {
        text: "Fixed minor interface bugs.",
        type: "fix",
      },
    ],
  },
  {
    version: "v3.0.0",
    date: "2026-02-07",
    changes: [
      {
        text: "Introduced VINS+ ecosystem concept.",
        type: "update",
      },
      {
        text: "Updated navigation and project pages.",
        type: "update",
      },
      {
        text: "Fixed project detail rendering issues.",
        type: "fix",
      },
    ],
  },
  {
    version: "v1.0.0",
    date: "2025-12-06",
    changes: [
      {
        text: "Initial portfolio release.",
        type: "update",
      },
    ],
  },
];

const TYPE = {
  update: {
    icon: Sparkles,
    label: "Added",
  },
  fix: {
    icon: Hammer,
    label: "Fixed",
  },
  bug: {
    icon: Bug,
    label: "Bug",
  },
};

function formatDate(date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export default function ChangelogPage() {
  const reduceMotion = useReducedMotion();

  const totalChanges = CHANGELOGS.reduce(
    (total, log) => total + log.changes.length,
    0
  );

  return (
    <main className="section-space bg-white font-sans text-[var(--color-foreground)]">
      <div className="container-main">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            ease: "easeOut",
          }}
          className="mb-10 lg:mb-14"
        >
          <h1 className="display">
            Change
            <span className="text-[var(--color-brand-ink)]">
              log.
            </span>
          </h1>

          <p className="body-large mt-6 max-w-2xl">
            A transparent record of improvements,
            experiments, bug fixes, and updates
            throughout the evolution of AUREN.
          </p>
        </motion.header>

        <motion.section
          aria-labelledby="release-title"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.45,
            delay: reduceMotion ? 0 : 0.1,
            ease: "easeOut",
          }}
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <History
                size={22}
                strokeWidth={1.7}
                aria-hidden="true"
                className="text-[var(--color-brand-ink)]"
              />

              <h2
                id="release-title"
                className="text-xl font-semibold tracking-tight"
              >
                Release History
              </h2>
            </div>

            <span className="text-sm tabular-nums text-muted">
              {CHANGELOGS.length} Releases · {totalChanges} Changes
            </span>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-label="Changelog table"
            className="
              w-full overflow-x-auto
              rounded-[var(--radius-lg)]
              border border-[var(--color-border)]
            "
          >
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead className="bg-[var(--color-surface-alt)]">
                <tr className="border-b border-[var(--color-border)]">
                  <th
                    scope="col"
                    className="w-[16%] px-6 py-5 text-xs font-semibold uppercase tracking-wider"
                  >
                    Version
                  </th>

                  <th
                    scope="col"
                    className="w-[20%] px-6 py-5 text-xs font-semibold uppercase tracking-wider"
                  >
                    Release Date
                  </th>

                  <th
                    scope="col"
                    className="w-[15%] px-6 py-5 text-xs font-semibold uppercase tracking-wider"
                  >
                    Type
                  </th>

                  <th
                    scope="col"
                    className="px-6 py-5 text-xs font-semibold uppercase tracking-wider"
                  >
                    Changes
                  </th>
                </tr>
              </thead>

              {CHANGELOGS.map((log, logIndex) => (
                <tbody
                  key={log.version}
                  className="border-b border-[var(--color-border)] last:border-b-0"
                >
                  {log.changes.map((item, index) => {
                    const changeType = TYPE[item.type] ?? TYPE.update;
                    const Icon = changeType.icon;

                    return (
                      <tr
                        key={`${log.version}-${index}`}
                        className="
                          group
                          transition-colors
                          hover:bg-[var(--color-surface-alt)]
                        "
                      >
                        {index === 0 && (
                          <>
                            <th
                              scope="rowgroup"
                              rowSpan={log.changes.length}
                              className="
                                px-6 py-6
                                align-top
                                whitespace-nowrap
                              "
                            >
                              <span className="text-base font-semibold text-[var(--color-brand-ink)]">
                                {log.version}
                              </span>

                              {logIndex === 0 && (
                                <span className="mt-2 block text-[11px] font-normal text-muted">
                                  Latest Release
                                </span>
                              )}
                            </th>

                            <td
                              rowSpan={log.changes.length}
                              className="
                                px-6 py-6
                                align-top
                                whitespace-nowrap
                              "
                            >
                              <div className="flex items-center gap-2 text-sm text-muted">
                                <CalendarDays
                                  size={15}
                                  strokeWidth={1.7}
                                  aria-hidden="true"
                                  className="shrink-0"
                                />

                                <time dateTime={log.date}>
                                  {formatDate(log.date)}
                                </time>
                              </div>
                            </td>
                          </>
                        )}

                        <td
                          className={`
                            px-6 py-5 align-top
                            ${
                              index < log.changes.length - 1
                                ? "border-b border-[var(--color-border)]"
                                : ""
                            }
                          `}
                        >
                          <span
                            className="
                              inline-flex items-center gap-2
                              rounded-[var(--radius-sm)]
                              bg-[var(--color-brand-soft)]
                              px-3 py-1.5
                              text-xs font-medium
                              text-[var(--color-brand-ink)]
                            "
                          >
                            <Icon
                              size={14}
                              strokeWidth={1.8}
                              aria-hidden="true"
                            />

                            {changeType.label}
                          </span>
                        </td>

                        <td
                          className={`
                            px-6 py-5
                            align-top
                            text-sm leading-7
                            text-[var(--color-muted)]
                            ${
                              index < log.changes.length - 1
                                ? "border-b border-[var(--color-border)]"
                                : ""
                            }
                          `}
                        >
                          {item.text}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              ))}
            </table>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
            <span>
              Showing all {CHANGELOGS.length} releases
            </span>

            <span>
              AUREN · Release History
            </span>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
