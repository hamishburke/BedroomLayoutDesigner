import { type App, Stack } from 'aws-cdk-lib';
import { CloudFrontCertificateStack, HOME_REGION, StaticSite } from 'hosting-infra';

export const DOMAIN_NAMES = ['bedroomlayout.app', 'www.bedroomlayout.app'];

/**
 * Same policy Netlify served from netlify.toml, moved here unchanged. Google
 * Fonts stays allowed because index.html loads it.
 */
export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob:",
  "font-src 'self' https://fonts.gstatic.com data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "manifest-src 'self'",
  "worker-src 'self'",
].join('; ');

/**
 * Two stacks, because CloudFront only accepts certificates from us-east-1 while
 * the site's bucket lives in Sydney. `crossRegionReferences` lets CDK hand the
 * certificate ARN from one to the other.
 */
export function defineStacks(app: App, account: string) {
  const certificate = new CloudFrontCertificateStack(app, 'BedroomLayoutCert', {
    env: { account, region: 'us-east-1' },
    crossRegionReferences: true,
    description: 'TLS certificate for bedroomlayout.app (DNS-validated in Cloudflare).',
    domainNames: DOMAIN_NAMES,
  });

  const stack = new Stack(app, 'BedroomLayoutSite', {
    env: { account, region: HOME_REGION },
    crossRegionReferences: true,
    description: 'bedroomlayout.app: S3 + CloudFront static hosting.',
  });

  const site = new StaticSite(stack, 'Site', {
    siteName: 'bedroomlayout',
    // Every page is its own file: /app is app.html, /bed-sizes is bed-sizes.html.
    routing: 'file',
    domain: { names: DOMAIN_NAMES, certificate: certificate.certificate },
    // GitHub's OIDC subject carries the permanent owner and repository ids, and the
    // deploy role trusts that exact string. Read it back with:
    //   gh api repos/hamishburke/BedroomLayoutDesigner/actions/oidc/customization/sub
    github: { owner: 'hamishburke@21288505', repo: 'BedroomLayoutDesigner@1108137730' },
    tags: { client: 'Hamish', project: 'bedroomlayout' },
    contentSecurityPolicy: CONTENT_SECURITY_POLICY,
    permissionsPolicy: 'camera=(), microphone=(), geolocation=(), payment=()',
  });

  return { certificate, stack, site };
}
