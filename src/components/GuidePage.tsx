import type { Block, Guide } from '../content/guides';
import { SITE } from '../content/site';
import RichText from './RichText';
import SiteFooter from './SiteFooter';

const formatDate = (iso: string): string =>
  new Intl.DateTimeFormat('en-NZ', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));

function GuideBlock({ block }: { block: Block }) {
  if (block.type === 'heading') return <h2>{block.text}</h2>;
  if (block.type === 'paragraph') {
    return (
      <p>
        <RichText text={block.text} />
      </p>
    );
  }
  if (block.type === 'list') {
    const List = block.ordered ? 'ol' : 'ul';
    return (
      <List>
        {block.items.map((item) => (
          <li key={item}>
            <RichText text={item} />
          </li>
        ))}
      </List>
    );
  }
  return (
    <div className="content-table" role="region" aria-label={block.caption} tabIndex={0}>
      <table>
        <caption>{block.caption}</caption>
        <thead>
          <tr>
            {block.head.map((cell) => (
              <th key={cell} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map(([first, ...rest]) => (
            <tr key={first}>
              <th scope="row">{first}</th>
              {rest.map((cell, index) => (
                <td key={block.head[index + 1]}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function GuidePage({ guide }: { guide: Guide }) {
  return (
    <>
      <header className="content-nav">
        <a href="/">{SITE.name}</a>
      </header>
      <main className="content">
        <h1>{guide.heading}</h1>
        <p className="content-intro">{guide.intro}</p>
        {guide.blocks.map((block, index) => (
          <GuideBlock key={index} block={block} />
        ))}
        <p className="content-cta">
          <a className="ui-btn ui-btn-primary" href="/app">
            Open the planner
          </a>
        </p>
        <p className="content-updated">
          Updated <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
