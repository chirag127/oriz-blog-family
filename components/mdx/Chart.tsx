import { type ChartSpec, formatIndian } from './chart-spec';
import { LazyChart } from './LazyChart';

interface ChartProps {
  readonly spec: ChartSpec;
}

/**
 * Chart in a post. The static HTML holds the title and a data table (readable without JavaScript and
 * indexed by search). The recharts drawing loads lazily when the chart scrolls near the viewport.
 */
export function Chart({ spec }: ChartProps) {
  return (
    <figure className="not-prose my-8 rounded-lg border bg-card p-4 text-card-foreground">
      <figcaption className="mb-3 text-sm font-semibold">{spec.title}</figcaption>
      <LazyChart spec={spec} />
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-muted-foreground">Show the numbers</summary>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr>
                <th className="border-b py-1 pr-3">{spec.xKey}</th>
                {spec.series.map((s) => (
                  <th key={s.key} className="border-b py-1 pr-3">
                    {s.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {spec.data.map((row) => (
                <tr key={String(row[spec.xKey])}>
                  <td className="border-b py-1 pr-3">{row[spec.xKey]}</td>
                  {spec.series.map((s) => {
                    const value = row[s.key];
                    return (
                      <td key={s.key} className="border-b py-1 pr-3 tabular-nums">
                        {typeof value === 'number' ? formatIndian(value) : value}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          {spec.unit && <p className="mt-1 text-xs text-muted-foreground">Unit: {spec.unit}</p>}
        </div>
      </details>
    </figure>
  );
}
