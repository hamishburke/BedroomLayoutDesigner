import { GUIDES } from '../content/guides';
import { SITE } from '../content/site';

export default function SiteFooter() {
  return (
    <footer className="content-nav">
      <a href="/app">Planner</a>
      {GUIDES.map((guide) => (
        <a key={guide.path} href={guide.path}>
          {guide.heading}
        </a>
      ))}
      <span>
        Made by <a href={SITE.creator.url}>{SITE.creator.name}</a>
      </span>
    </footer>
  );
}
