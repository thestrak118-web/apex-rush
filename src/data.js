// The cars, colours, prices and what is open. Plain values without three.js, so the saved game can be checked against them in Node tests too.
import {TRACKS} from './track.js';
export const CARS=[
 {id:'apex',name:'Apex 01',note:'Balanced mid-engine coupe',price:0,top:78,acc:15,grip:25,nitro:3.2},
 {id:'pipkin',name:'Pipkin',note:'Small, light, sticks in every corner',price:2500,top:75,acc:16.5,grip:28.6,nitro:3},
 {id:'bulwark',name:'Bulwark',note:'Huge punch, needs a firm hand',price:6000,top:82,acc:19,grip:24,nitro:3},
 {id:'tideline',name:'Tideline GT',note:'Built for long fast bends',price:14000,top:87,acc:17,grip:26.5,nitro:3.8},
 {id:'nyx',name:'Nyx 9',note:'The fastest thing on the mountain',price:30000,top:94,acc:20.5,grip:29,nitro:4.3}];
export const PAINTS=[['Azure',0x0766d8],['Signal red',0xd01a12],['Chevron yellow',0xf2a900],['Pearl',0xe9e6dd],['Graphite',0x23272e],['Pine',0x0d5a3c],['Violet',0x5a1fc0],['Copper',0xb2501c]];
export const UPG=[['engine','Engine'],['tyres','Tyres'],['nitro','Nitro']];
export const upCost=(car,l)=>Math.round((500+car.price*.07)*(l+1)/50)*50;
export const specOf=(car,u={})=>({top:car.top*(1+.02*(u.engine||0)),acc:car.acc*(1+.055*(u.engine||0)),grip:car.grip*(1+.04*(u.tyres||0)),nitro:car.nitro*(1+.13*(u.nitro||0))});
/** Prize money in coins. Drifts and overtakes add to it, but together never more than BONUS of what the winner of the same race gets: so a good place always pays more than any trick on the way. */
export const prizeOf=(rank,tier,track,share=1)=>Math.round([1000,700,500,300,200,120][rank-1]*(1+tier*.8)*(1+track*.12)*share/10)*10,BONUS=.3;
export const bonusMax=(tier,track,share=1)=>Math.round(prizeOf(1,tier,track,share)*BONUS/5)*5,driftCoins=points=>Math.min(200,Math.round(points*40/5)*5);
/** s: the stars of a saved game. A road opens with the stars of all roads together, a level with a star on the level below it. */
export const starSum=s=>Object.values(s).reduce((a,b)=>a+b,0),roadOpen=(s,i)=>starSum(s)>=TRACKS[i].stars,levelOpen=(s,i,k)=>k===0||(s[TRACKS[i].id+(k-1)]||0)>0;
/** What a race against a friend pays this player, as [tier, track, share] for prizeOf and bonusMax. The one who creates the race may choose any road and level, and everybody gets a strong car for it,
 * so it pays half, and half of the best race this player has opened in the own career when the chosen one is worth more. Then it never earns faster than racing alone (tools/sinov-mukofot.mjs). */
export const FRIEND=.5,friendPays=(s,tier,track)=>{const win=(k,i)=>prizeOf(1,k,i);let top=[0,0];for(let i=0;i<TRACKS.length;i++)for(let k=0;k<3;k++)if(roadOpen(s,i)&&levelOpen(s,i,k)&&win(k,i)<=win(tier,track)&&win(k,i)>win(...top))top=[k,i];return[...top,FRIEND]};
