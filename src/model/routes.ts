export type Route={view:'home'|'lab'|'exam'|'kit'}|{view:'lesson';index:number};
export function parseRoute(hash:string,total:number):Route {const p=hash.replace(/^#\/?/,'');if(p==='lab'||p==='exam'||p==='kit')return {view:p};const m=/^lesson\/(\d+)$/.exec(p);if(m){const i=Number(m[1])-1;if(i>=0&&i<total)return {view:'lesson',index:i}}return {view:'home'}}
export function routeHash(route:Route):string{return route.view==='lesson'?`#/lesson/${route.index+1}`:route.view==='home'?'#/':`#/${route.view}`}
