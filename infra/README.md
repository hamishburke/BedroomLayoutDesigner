# bedroomlayout.app infrastructure

Two CDK stacks built from the shared `StaticSite` construct in
[hamishburke/hosting-infra](https://github.com/hamishburke/hosting-infra) (pinned to a commit in `package.json`):

- **BedroomLayoutCert** (us-east-1): the TLS certificate. CloudFront only takes
  certificates from us-east-1, so it gets its own stack there.
- **BedroomLayoutSite** (ap-southeast-2): private S3 bucket, CloudFront
  distribution, clean URLs (`/app` serves `app.html`) and security headers at the edge, and a deploy role
  only this repo's `production` environment can assume.

`.github/workflows/deploy.yml` builds the app and syncs `dist/` on every push to
`main`. It skips until the repository variables below exist.

The full first-deploy and DNS steps are in the hosting-infra runbook
(`RUNBOOK.md`). The short version:

```bash
cd infra
npm install            # first time: also commit the package-lock.json this creates
npm test               # unit tests, no AWS calls
npx cdk deploy --all   # pauses on the cert until its validation CNAME is in Cloudflare
```

Then set these from the `BedroomLayoutSite` stack outputs:

| Where | Name | Value |
| --- | --- | --- |
| Repository secret | `AWS_DEPLOY_ROLE_ARN` | `DeployRoleArn` output |
| Repository variable | `AWS_SITE_BUCKET` | `BucketName` output |
| Repository variable | `AWS_DISTRIBUTION_ID` | `DistributionId` output |

The role ARN is a secret only to keep the account ID out of this public repo's logs.

## Check before changing DNS

Every page is its own file, so there is no SPA fallback. On the
`DistributionDomainName` address:

```bash
D=https://dxxxxxxxx.cloudfront.net
curl -sI $D/ | grep -iE "^HTTP|content-security-policy|x-cache"   # 200 with the CSP
curl -sI $D/app | head -1                # 200 (app.html)
curl -sI $D/bed-sizes | head -1          # 200 (bed-sizes.html)
curl -sI $D/sitemap.xml | head -1        # 200
curl -sI $D/made-up-page | head -1       # 404, body is 404.html
```

One difference from Netlify: `netlify.toml` sent anything under `/app/` to
`app.html`. Here `/app` and `/app/` work, but a deeper path such as
`/app/room-1` returns the 404 page. The app never links to such a path itself.
