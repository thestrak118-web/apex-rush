// Race server on Vercel: the same rooms as on your own computer. Open /api/ws in a browser: "shared" must be true (Redis connected).
import http from 'node:http';import {attach} from '../server/rooms.mjs';
const server=http.createServer((q,r)=>{r.setHeader('Content-Type','application/json');r.setHeader('Cache-Control','no-store');r.end(JSON.stringify({ok:true,shared:rooms.info().shared}))}),rooms=attach(server,{proxy:true});
export default server;
