#!/usr/bin/env node
import { App } from 'aws-cdk-lib';
import { defineStacks } from '../lib/app';

const app = new App();

// From your AWS credentials when you run cdk; -c account=... works for a dry synth.
const account = process.env.CDK_DEFAULT_ACCOUNT ?? app.node.tryGetContext('account');
if (typeof account !== 'string' || account.length === 0) {
  throw new Error('No AWS account: sign in (aws sso login) or pass -c account=123456789012');
}

defineStacks(app, account);
