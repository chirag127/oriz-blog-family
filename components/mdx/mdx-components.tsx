import Link from 'next/link';
import type { AnchorHTMLAttributes, HTMLAttributes, TableHTMLAttributes } from 'react';
import { BASE_PATH } from '@/lib/site';
import { Callout } from './Callout';
import { Chart } from './Chart';
import { GlossaryTerm } from './GlossaryTerm';
import { Mermaid } from './Mermaid';
import { ToolLink } from './ToolLink';

function MdxAnchor({ href = '', children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (href.startsWith(`${BASE_PATH}/`) || href === BASE_PATH) {
    const inner = href.slice(BASE_PATH.length) || '/';
    return (
      <Link href={inner} {...rest}>
        {children}
      </Link>
    );
  }
  if (href.startsWith('#')) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  const external = /^https?:\/\//i.test(href) && !href.startsWith('https://oriz.in');
  return (
    <a
      href={href}
      rel={external ? 'noopener noreferrer' : rest.rel}
      target={external ? '_blank' : rest.target}
      {...rest}
    >
      {children}
    </a>
  );
}

function MdxTable(props: TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="my-6 overflow-x-auto rounded-lg border">
      <table {...props} className="m-0 w-full border-collapse text-sm" />
    </div>
  );
}

function MdxHeading(Tag: 'h2' | 'h3' | 'h4') {
  return function Heading({ id, children, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
    return (
      <Tag id={id} {...rest}>
        {id ? (
          <a href={`#${id}`} className="no-underline hover:underline">
            {children}
          </a>
        ) : (
          children
        )}
      </Tag>
    );
  };
}

export const mdxComponents = {
  a: MdxAnchor,
  table: MdxTable,
  h2: MdxHeading('h2'),
  h3: MdxHeading('h3'),
  h4: MdxHeading('h4'),
  Callout,
  Chart,
  GlossaryTerm,
  Mermaid,
  ToolLink,
};
