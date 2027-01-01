// Vercel build step: tell the page where its race server is. The copy in the repository stays clean, so it can also go to CrazyGames.
// Vercel gives every deployment several addresses and asks strangers to sign in on most of them. Only the production address is
// open to everybody, so the invitation link and the race server always use that one.
import fs from 'node:fs';
const home=process.env.VERCEL_PROJECT_PRODUCTION_URL,site=home?'https://'+home+'/':'',f=new URL('../public/index.html',import.meta.url),t=fs.readFileSync(f,'utf8');
if(!t.includes('<head>'))throw new Error('no <head> in public/index.html');
if(!t.includes('name="race-server"'))fs.writeFileSync(f,t.replace('<head>',`<head><meta name="race-server" content="${site||'/'}api/ws"${site?` data-page="${site}"`:''}>`));
console.log('race server:',(site||'/')+'api/ws');
