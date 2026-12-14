export const ohm=(u:number,r:number)=>({current:u/r,power:u*u/r});
export const divider=(u:number,r1:number,r2:number)=>({output:u*r2/(r1+r2),current:u/(r1+r2)});
export const led=(u:number,r:number,vf:number)=>{const current=Math.max(0,(u-vf)/r);return {current,power:current*current*r}};
export const rc=(u:number,rK:number,cMicro:number,t:number)=>{const tau=rK*cMicro/1000;return {tau,output:u*(1-Math.exp(-t/tau))}};
export const pwm=(u:number,d:number,f:number)=>({period:1000/f,high:1000/f*d/100,average:u*d/100});
export type Fault='ok'|'open'|'reverse'|'short'|'power';
export function fault(f:Fault){const supply=f==='power'?0:5;const current=f==='open'||f==='reverse'?0:f==='short'?5/680:supply?3/680:0;const node=f==='open'?null:f==='reverse'?5:f==='short'||!supply?0:2;return {supply,current,node}}
