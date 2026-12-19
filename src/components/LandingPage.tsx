import './LandingPage.css';
import './ContentPage.css';
import { GUIDES } from '../content/guides';
import { LANDING_FACTS, LANDING_FAQ_ITEMS, LANDING_INTRO_BULLETS, LANDING_STEPS } from '../content/landingContent';
import { SITE } from '../content/site';
import RichText from './RichText';
import SiteFooter from './SiteFooter';

type LandingCtaPlacement = 'launchpad' | 'details';

interface LandingPageProps {
  onStartPlanning: (placement: LandingCtaPlacement) => void;
  isOpeningPlanner?: boolean;
}

export default function LandingPage({ onStartPlanning, isOpeningPlanner = false }: LandingPageProps) {
  return (
    <>
      <main>
        <div className="landing-intro">
          <div className="landing-preview-shell" aria-hidden="true">
            <div className="landing-preview-shell-gradient" />
            <div className="landing-preview-shell-content">
              <div className="landing-preview-shell-header" />
              <div className="landing-preview-shell-main">
                <div className="landing-preview-shell-canvas" />
                <div className="landing-preview-shell-rail" />
              </div>
            </div>
          </div>
          <div className="landing-overlay-root">
            <section className="landing-overlay-panel" aria-label="Start planning">
              <p className="landing-overlay-kicker">{SITE.name}</p>
              <h1 className="landing-overlay-title">Design a bedroom layout that actually fits.</h1>
              <p className="landing-overlay-subtitle">
                Plan with exact dimensions, place furniture confidently, and export a printable PDF.
              </p>
              <ul className="landing-overlay-list" aria-label="Planner highlights">
                {LANDING_INTRO_BULLETS.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="landing-overlay-actions">
                <button
                  className="ui-btn ui-btn-primary"
                  onClick={() => onStartPlanning('launchpad')}
                  disabled={isOpeningPlanner}
                >
                  {isOpeningPlanner ? 'Opening Planner...' : 'Start Planning'}
                </button>
                <a className="ui-btn ui-btn-secondary" href="#details">
                  How It Works
                </a>
              </div>
            </section>
          </div>
        </div>

        <div className="content" id="details">
          <h2>What it does</h2>
          <p className="content-intro">{SITE.summary}</p>

          <h2>How to plan a bedroom</h2>
          <ol>
            {LANDING_STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          <h2>Details</h2>
          <dl className="content-facts">
            {LANDING_FACTS.map((fact) => (
              <div key={fact.term}>
                <dt>{fact.term}</dt>
                <dd>
                  <RichText text={fact.detail} />
                </dd>
              </div>
            ))}
          </dl>

          <h2>Questions</h2>
          {LANDING_FAQ_ITEMS.map((item) => (
            <div key={item.question}>
              <h3>{item.question}</h3>
              <p>
                <RichText text={item.answer} />
              </p>
            </div>
          ))}

          <h2>Guides</h2>
          <ul>
            {GUIDES.map((guide) => (
              <li key={guide.path}>
                <a href={guide.path}>{guide.heading}</a>
              </li>
            ))}
          </ul>

          <p className="content-cta">
            <button
              className="ui-btn ui-btn-primary"
              onClick={() => onStartPlanning('details')}
              disabled={isOpeningPlanner}
            >
              {isOpeningPlanner ? 'Opening Planner...' : 'Start Planning'}
            </button>
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

export type { LandingCtaPlacement };
