const KEY='apexRush2';const def=()=>({coins:0,car:'apex',own:['apex'],paint:{},up:{},stars:{},best:{},track:0,tier:0,sound:true,music:true,quality:'auto',seen:false});
export const save=(()=>{let s=def();try{Object.assign(s,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}return s})();
export const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(save))}catch{}};
export const stars=()=>Object.values(save.stars).reduce((a,b)=>a+b,0);
export const ups=id=>save.up[id]||(save.up[id]={engine:0,tyres:0,nitro:0});
