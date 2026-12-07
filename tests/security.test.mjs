import {test} from 'node:test';import assert from 'node:assert/strict';import {allowGroq} from '../netlify/functions/limits.mjs';
const event={headers:{'x-nf-client-connection-ip':'192.0.2.1'}}, env={UPSTASH_REDIS_REST_URL:'https://example.invalid',UPSTASH_REDIS_REST_TOKEN:'fake'};
test('produção sem Redis bloqueia Groq',async()=>assert.equal(await allowGroq(event,{CONTEXT:'production'}),false));
test('sem IP confiável bloqueia Groq',async()=>assert.equal(await allowGroq({},env),false));
test('Redis indisponível bloqueia Groq',async()=>assert.equal(await allowGroq(event,env,async()=>{throw Error()}),false));
test('Redis autoriza atomicamente',async()=>assert.equal(await allowGroq(event,env,async(u,o)=>{const a=JSON.parse(o.body);assert.equal(a[0],'EVAL');assert.equal(a[2],4);assert.ok(!o.body.includes('192.0.2.1'));return {ok:true,json:async()=>({result:1})}}),true));
test('limite atingido bloqueia Groq',async()=>assert.equal(await allowGroq(event,env,async()=>({ok:true,json:async()=>({result:0})})),false));
