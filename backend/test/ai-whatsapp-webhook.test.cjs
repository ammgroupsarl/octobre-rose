const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createHmac } = require('node:crypto');
const { webhookConfig, verifyChallenge, validSignature, validEnvelope } = require(
  process.env.ECOROSE_WA_TEST_SOURCE === '1'
    ? '../src/modules/ai/whatsapp/webhook.security.ts'
    : '../dist/modules/ai/whatsapp/webhook.security.js');
const token = 'a'.repeat(64);
const secret = 'b'.repeat(32);
const account = '1234567890';
const env = {
  ECOROSE_WHATSAPP_WEBHOOK_MODE: 'verify-only',
  ECOROSE_WHATSAPP_VERIFY_TOKEN: token,
  ECOROSE_WHATSAPP_APP_SECRET: secret,
  ECOROSE_WHATSAPP_WABA_ID: account,
};
const query = {'hub.mode':'subscribe','hub.verify_token':token,'hub.challenge':'000123'};
const payload = {object:'whatsapp_business_account', entry:[{id:account,changes:[{field:'messages',value:{}}]}]};
const bytes = Buffer.from(JSON.stringify(payload));
const sign = raw => 'sha256='+createHmac('sha256',secret).update(raw).digest('hex');

test('disabled by default and any other mode', () => {
  assert.equal(webhookConfig({}),null);
  assert.equal(webhookConfig({...env,ECOROSE_WHATSAPP_WEBHOOK_MODE:'live'}),null);
});
test('malformed configuration is rejected', () => {
  for(const name of Object.keys(env)) assert.equal(webhookConfig({...env,[name]:''}),null);
  assert.deepEqual(webhookConfig(env),{verifyToken:token,appSecret:secret,accountId:account});
});
test('valid challenge preserved exactly', () => assert.equal(verifyChallenge(query,token),'000123'));
test('wrong token and malformed query denied', () => {
  for(const q of [{...query,'hub.verify_token':'c'.repeat(64)}, {...query,'hub.verify_token':[token]}, {...query,'hub.mode':'other'}, {...query,'hub.challenge':'<script>'}]) assert.equal(verifyChallenge(q,token),null);
});
test('valid raw signature accepted', () => assert.equal(validSignature(bytes,sign(bytes),secret),true));
test('raw tampering, missing and invalid signature denied', () => {
  assert.equal(validSignature(Buffer.concat([bytes,Buffer.from(' ')]),sign(bytes),secret),false);
  for(const s of [undefined,'sha256=abc','sha1='+'0'.repeat(64),[sign(bytes)]]) assert.equal(validSignature(bytes,s,secret),false);
});
test('empty and oversized bodies denied', () => {
  for(const b of [Buffer.alloc(0),Buffer.alloc(32769)]) assert.equal(validSignature(b,sign(b),secret),false);
});
test('only configured WhatsApp account events accepted', () => {
  assert.equal(validEnvelope(payload,account),true);
  assert.equal(validEnvelope(payload,'99999'),false);
  assert.equal(validEnvelope({...payload,object:'page'},account),false);
  assert.equal(validEnvelope({...payload,entry:[]},account),false);
  assert.equal(validEnvelope({...payload,entry:[{...payload.entry[0],changes:[{field:'other',value:{}}]}]},account),false);
});
