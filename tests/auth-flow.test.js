import test from 'node:test';
import assert from 'node:assert/strict';
import {RESEND_COOLDOWN_SECONDS,signUpOutcome,isRateLimited,authErrorMessage,secondsUntil} from '../src/auth-flow.js';
import {passwordRequirementText} from '../src/password.js';

test('sign-up without a session asks the user to check email; with a session it signs in',()=>{
 assert.equal(signUpOutcome({user:{id:'u'},session:null}),'check-email');
 assert.equal(signUpOutcome({}),'check-email');
 assert.equal(signUpOutcome(undefined),'check-email');
 assert.equal(signUpOutcome({session:{access_token:'synthetic'}}),'signed-in');
});
test('rate limits are recognised by HTTP status or Supabase error code',()=>{
 assert.ok(isRateLimited({status:429}));
 assert.ok(isRateLimited({code:'over_email_send_rate_limit'}));
 assert.ok(isRateLimited({code:'over_request_rate_limit'}));
 assert.ok(!isRateLimited({status:400,code:'weak_password'}));
 assert.ok(!isRateLimited(null));
});
test('auth errors map to plain language',()=>{
 assert.equal(authErrorMessage(null),'');
 assert.equal(authErrorMessage({code:'weak_password',message:'Password should contain…'}),passwordRequirementText);
 assert.match(authErrorMessage({status:429,message:'email rate limit exceeded'}),/wait a few minutes/);
 assert.equal(authErrorMessage({message:'Invalid login credentials'}),'Invalid login credentials');
 assert.match(authErrorMessage({}),/try again/);
});
test('resend countdown rounds up, never goes negative and spans the full cooldown',()=>{
 assert.equal(RESEND_COOLDOWN_SECONDS,60);
 const start=1_000_000;
 assert.equal(secondsUntil(start+RESEND_COOLDOWN_SECONDS*1000,start),60);
 assert.equal(secondsUntil(start+1500,start),2);
 assert.equal(secondsUntil(start+1,start),1);
 assert.equal(secondsUntil(start,start),0);
 assert.equal(secondsUntil(start,start+5000),0);
 assert.equal(secondsUntil(0,start),0);
});
