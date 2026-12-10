import { GLOSSARY } from '@/lib/glossary';

interface GlossaryTermProps {
  readonly id: string;
  readonly children?: React.ReactNode;
}

/**
 * A glossary word with a definition popover. Uses the native HTML popover API (popovertarget), so it
 * works without any JavaScript bundle. Browsers without popover support still show the definition
 * through the title attribute.
 */
export function GlossaryTerm({ id, children }: GlossaryTermProps) {
  const entry = GLOSSARY.find((item) => item.id === id);
  if (!entry) return <>{children}</>;
  const popoverId = `gloss-${id}`;
  return (
    <>
      <button
        type="button"
        popoverTarget={popoverId}
        title={entry.definition}
        className="cursor-help border-0 bg-transparent p-0 font-[inherit] text-[length:inherit] text-inherit underline decoration-dotted underline-offset-4 hover:decoration-solid"
      >
        {children}
      </button>
      <span
        id={popoverId}
        popover="auto"
        role="tooltip"
        className="m-auto max-w-sm rounded-lg border bg-popover p-4 text-sm text-popover-foreground shadow-lg"
      >
        <strong className="block">{entry.terms[0]}</strong>
        <span className="mt-1 block">{entry.definition}</span>
      </span>
    </>
  );
}
