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
