'use client';

import { type ComponentType, useEffect, useRef, useState } from 'react';
import type { ChartSpec } from './chart-spec';

type Drawn = ComponentType<{ readonly spec: ChartSpec }>;

/** Loads recharts only when the chart is within 300px of the viewport. */
export function LazyChart({ spec }: { readonly spec: ChartSpec }) {
  const ref = useRef<HTMLDivElement>(null);
  const [Drawing, setDrawing] = useState<Drawn | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const load = () => {
      import('./ChartDrawing').then((mod) => setDrawing(() => mod.ChartDrawing)).catch(() => setFailed(true));
    };
    if (typeof IntersectionObserver !== 'function') {
      load();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          load();
        }
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="h-64 w-full" data-chart={spec.type}>
      {Drawing ? (
        <Drawing spec={spec} />
      ) : (
        <div className="grid h-full place-items-center rounded-md bg-muted text-sm text-muted-foreground">
          {failed ? 'The chart could not load. The numbers are below.' : 'Loading chart...'}
        </div>
      )}
    </div>
  );
}
