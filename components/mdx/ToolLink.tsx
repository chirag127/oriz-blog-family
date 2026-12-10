import { ArrowUpRight } from 'lucide-react';
import { TOOL_APPS, toolUrl } from '@/lib/site';

interface ToolLinkProps {
  readonly app: string;
  readonly tool: string;
  readonly label: string;
}

/**
 * Card link to a free tool in a sibling oriz.in app. The apps are separate Workers, so this is a plain
 * link (full page load). Unknown apps fall back to the oriz.in tools directory.
 */
export function ToolLink({ app, tool, label }: ToolLinkProps) {
  const appName = TOOL_APPS[app]?.name ?? 'Oriz tools';
  return (
    <a
      href={toolUrl(app, tool)}
      data-tool-link={`${app}/${tool}`}
      className="not-prose my-6 flex items-center justify-between gap-3 rounded-lg border bg-card px-4 py-3 text-card-foreground no-underline transition-colors hover:bg-accent"
    >
      <span className="flex flex-col">
        <span className="text-xs font-medium text-muted-foreground">Free tool: {appName}</span>
        <span className="font-medium">{label}</span>
      </span>
      <ArrowUpRight className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
    </a>
  );
}
