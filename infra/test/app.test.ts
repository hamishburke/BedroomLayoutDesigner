import { test } from 'node:test';
import { App } from 'aws-cdk-lib';
import { Match, Template } from 'aws-cdk-lib/assertions';
import { CONTENT_SECURITY_POLICY, DOMAIN_NAMES, defineStacks } from '../lib/app';

// Synthetic account only: no AWS calls.
const { certificate, stack } = defineStacks(new App(), '123456789012');
const site = Template.fromStack(stack);

test('certificate covers apex and www and validates by DNS', () => {
  Template.fromStack(certificate).hasResourceProperties('AWS::CertificateManager::Certificate', {
    DomainName: 'bedroomlayout.app',
    SubjectAlternativeNames: ['www.bedroomlayout.app'],
    ValidationMethod: 'DNS',
  });
});

test('distribution answers on both names with the Netlify-era CSP', () => {
  site.hasResourceProperties('AWS::CloudFront::Distribution', {
    DistributionConfig: Match.objectLike({ Aliases: DOMAIN_NAMES }),
  });
  site.hasResourceProperties('AWS::CloudFront::ResponseHeadersPolicy', {
    ResponseHeadersPolicyConfig: Match.objectLike({
      SecurityHeadersConfig: Match.objectLike({
        ContentSecurityPolicy: { ContentSecurityPolicy: CONTENT_SECURITY_POLICY, Override: true },
      }),
    }),
  });
});

test('unknown paths serve 404.html with a 404', () => {
  site.hasResourceProperties('AWS::CloudFront::Distribution', {
    DistributionConfig: Match.objectLike({
      CustomErrorResponses: Match.arrayWith([
        Match.objectLike({ ErrorCode: 403, ResponseCode: 404, ResponsePagePath: '/404.html' }),
      ]),
    }),
  });
});

test('only this repo’s production environment can deploy', () => {
  site.hasResourceProperties('AWS::IAM::Role', {
    RoleName: 'github-deploy-bedroomlayout',
    AssumeRolePolicyDocument: {
      Statement: [
        Match.objectLike({
          Condition: {
            StringEquals: Match.objectLike({
              'token.actions.githubusercontent.com:sub':
                'repo:hamishburke@21288505/BedroomLayoutDesigner@1108137730:environment:production',
            }),
          },
        }),
      ],
    },
  });
});
