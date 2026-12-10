import type { ReactNode } from 'react';

type CalloutType = 'not-advice' | 'tip' | 'warning' | 'info';

const STYLES: Record<CalloutType, { readonly label: string; readonly className: string }> = {
  'not-advice': {
    label: 'Please note',
    className: 'border-amber-500/60 bg-amber-50 text-amber-950 dark:bg-amber-950/30 dark:text-amber-50',
  },
  tip: {
    label: 'Tip',
    className:
      'border-emerald-500/60 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-50',
  },
  warning: {
    label: 'Warning',
    className: 'border-red-500/60 bg-red-50 text-red-950 dark:bg-red-950/30 dark:text-red-50',
  },
  info: {
    label: 'Note',
    className: 'border-sky-500/60 bg-sky-50 text-sky-950 dark:bg-sky-950/30 dark:text-sky-50',
  },
};

interface CalloutProps {
  readonly type?: string;
  readonly title?: string;
  readonly children?: ReactNode;
}

/** Boxed note inside a post. `not-advice` is the YMYL disclaimer box. */
export function Callout({ type = 'info', title, children }: CalloutProps) {
  const style = STYLES[(type in STYLES ? type : 'info') as CalloutType];
  return (
    <aside
      role="note"
      data-callout={type}
      className={`not-prose my-6 rounded-lg border-l-4 px-4 py-3 text-[0.95rem] leading-relaxed ${style.className}`}
    >
      <p className="m-0 font-semibold">{title ?? style.label}</p>
      <div className="mt-1 [&>p]:my-1">{children}</div>
    </aside>
  );
}
