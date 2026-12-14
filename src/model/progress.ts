export interface Progress {current:number; done:Record<string,boolean>; checks:Record<string,Record<string,boolean>>; notes:Record<string,string>; scores:Record<string,number>; exam:number|null; kit:Record<string,boolean>}
export interface LessonRule {checkCount:number; questionCount:number}
export const STORAGE_KEY = 'electrolab-v1';
export const fresh = ():Progress => ({current:0,done:{},checks:{},notes:{},scores:{},exam:null,kit:{}});
export function updateCompletion(p:Progress,i:number,r:LessonRule):Progress {
 const complete=Array.from({length:r.checkCount},(_,j)=>p.checks[i]?.[j]===true).every(Boolean)&&p.scores[i]===r.questionCount;
 return {...p,done:{...p.done,[i]:complete}};
}
export function setCheck(p:Progress,i:number,j:number,value:boolean,r:LessonRule):Progress {return updateCompletion({...p,checks:{...p.checks,[i]:{...p.checks[i],[j]:value}}},i,r)}
export function setScore(p:Progress,i:number,n:number,r:LessonRule):Progress {return updateCompletion({...p,scores:{...p.scores,[i]:Math.max(p.scores[i]??0,n)}},i,r)}
export function countDone(p:Progress,total:number):number {return Array.from({length:total},(_,i)=>p.done[i]===true).filter(Boolean).length}
export function grade(answers:Record<number,number>,keys:number[]):number|null {return keys.every((_,i)=>Number.isInteger(answers[i]))?keys.filter((k,i)=>answers[i]===k).length:null}
const obj=(x:unknown):x is Record<string,unknown>=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const int=(x:unknown,min:number,max:number):x is number=>typeof x==='number'&&Number.isInteger(x)&&x>=min&&x<=max;
export function parseProgress(raw:unknown,rules:LessonRule[],examCount:number):Progress {
 if(!obj(raw)||!int(raw.current,0,rules.length-1)||!obj(raw.checks)||!obj(raw.notes)||!obj(raw.scores)||!obj(raw.kit)||!obj(raw.done)) throw new Error('Некорректный формат прогресса');
 const p=fresh(); p.current=raw.current;
 for(const [i,r] of rules.entries()){
  const checks=raw.checks[i]; if(obj(checks)){p.checks[i]={};for(let j=0;j<r.checkCount;j++){const value=checks[j];if(typeof value==='boolean')p.checks[i][j]=value;}}
  const note=raw.notes[i];if(typeof note==='string')p.notes[i]=note;
  const score=raw.scores[i];if(int(score,0,r.questionCount))p.scores[i]=score;
  p.done=updateCompletion(p,i,r).done;
 }
 for(const [k,v] of Object.entries(raw.kit))if(/^\d+-\d+$/.test(k)&&typeof v==='boolean')p.kit[k]=v;
 p.exam=int(raw.exam,0,examCount)?raw.exam:null;return p;
}
