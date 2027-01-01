// Vercel build step: tell the page where its race server is. The copy in the repository stays clean, so it can also go to CrazyGames.
import fs from 'node:fs';
const f=new URL('../public/index.html',import.meta.url),t=fs.readFileSync(f,'utf8');if(!t.includes('name="race-server"')){if(!t.includes('<head>'))throw new Error('no <head> in public/index.html');fs.writeFileSync(f,t.replace('<head>','<head><meta name="race-server" content="/api/ws">'))}
console.log('race server: /api/ws');
