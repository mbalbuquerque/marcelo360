import { createHash } from 'node:crypto';
// Atomic shared counters; no raw IP stored. Fail closed for paid inference.
export async function allowGroq(event, env=process.env, request=fetch, now=Date.now()) {
 const url=env.UPSTASH_REDIS_REST_URL, token=env.UPSTASH_REDIS_REST_TOKEN;
 if(!url || !token) return env.CONTEXT !== 'production' && env.NETLIFY !== 'true';
 const ip=event.headers?.['x-nf-client-connection-ip'];
 if(!ip) return false;
 const hash=createHash('sha256').update(ip).digest('hex');
 const windows=[[60,5],[3600,30],[86400,100]];
 const keys=windows.map(([s])=>`m360:ip:${hash}:${s}:${Math.floor(now/1000/s)}`);
 keys.push(`m360:global:${Math.floor(now/86400000)}`);
 const lua="for i=1,#KEYS do if tonumber(redis.call('GET',KEYS[i]) or '0') >= tonumber(ARGV[i]) then return 0 end end; for i=1,#KEYS do local n=redis.call('INCR',KEYS[i]); if n==1 then redis.call('EXPIRE',KEYS[i],tonumber(ARGV[i+#KEYS])) end end; return 1";
 try {
  const r=await request(url,{method:'POST',headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json'},body:JSON.stringify(['EVAL',lua,4,...keys,5,30,100,500,60,3600,86400,86400]),signal:AbortSignal.timeout(3000)});
  return r.ok && (await r.json()).result===1;
 } catch {return false;}
}
