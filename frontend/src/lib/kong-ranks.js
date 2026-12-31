export const KONG_RANKS=[
{id:'baby',name:'Baby Kong',min:1,max:4,color:'#d8b45a',image:'./ranks/baby-kong.svg'},
{id:'rozruch',name:'Kong Rozruch',min:5,max:9,color:'#cd8a42',image:'./ranks/kong-rozruch.svg'},
{id:'zakwas',name:'Kong Zakwas',min:10,max:14,color:'#e49b43',image:'./ranks/kong-zakwas.svg'},
{id:'napompowany',name:'Kong Napompowany',min:15,max:19,color:'#e11d48',image:'./ranks/kong-napompowany.svg'},
{id:'silacz',name:'Kong Siłacz',min:20,max:24,color:'#c92b2b',image:'./ranks/kong-silacz.svg'},
{id:'zelazny',name:'Kong Żelazny',min:25,max:29,color:'#8b9aa8',image:'./ranks/kong-zelazny.svg'},
{id:'bestia',name:'Kong Bestia',min:30,max:34,color:'#f97316',image:'./ranks/kong-bestia.svg'},
{id:'kungfu',name:'Kong-Fu',min:35,max:39,color:'#0891b2',image:'./ranks/kong-fu.svg'},
{id:'tytan',name:'Kong Tytan',min:40,max:44,color:'#eab308',image:'./ranks/kong-tytan.svg'},
{id:'machinen',name:'Kong Machinen',min:45,max:49,color:'#ef4444',image:'./ranks/kong-machinen.svg'},
{id:'rutyniarz',name:'Kong Rutyniarz',min:50,max:54,color:'#a58b38',image:'./ranks/kong-rutyniarz.svg'},
{id:'weteran',name:'Kong Weteran',min:55,max:59,color:'#d6a64c',image:'./ranks/kong-weteran.svg'},
{id:'berserker',name:'Kong Berserker',min:60,max:64,color:'#c026d3',image:'./ranks/kong-berserker.svg'},
{id:'kolos',name:'Kong Kolos',min:65,max:69,color:'#9ca3af',image:'./ranks/kong-kolos.svg'},
{id:'potwor',name:'Kong Potwór',min:70,max:74,color:'#dc2626',image:'./ranks/kong-potwor.svg'},
{id:'legendarny',name:'Kong Legendarny',min:75,max:79,color:'#eab308',image:'./ranks/kong-legendarny.svg'},
{id:'alfa',name:'Kong Alfa',min:80,max:84,color:'#eab308',image:'./ranks/kong-alfa.svg'},
{id:'krol-dzungli',name:'Kong Król Dżungli',min:85,max:89,color:'#65a30d',image:'./ranks/kong-krol-dzungli.svg'},
{id:'mityczny',name:'Kong Mityczny',min:90,max:98,color:'#8b5cf6',image:'./ranks/kong-mityczny.svg'},
{id:'sztrong',name:'KONG SZTRONG',min:99,max:99,color:'#fbbf24',image:'./kong-180.png'}
];
export const xpForWorkout=w=>{const rows=Array.isArray(w?.entries)?w.entries:Array.isArray(w?.exercises)?w.exercises:[];const sets=rows.reduce((n,r)=>n+(Array.isArray(r?.sets)?r.sets.filter(s=>s&&(s.done||s.completed||s.w!=null||s.weight!=null||s.reps!=null)).length:0),0);return 500+Math.min(sets,40)*25};
export const kongProgress=S=>{const workouts=Array.isArray(S?.workouts)?S.workouts:[],xp=workouts.reduce((n,w)=>n+xpForWorkout(w),0),level=Math.min(99,Math.max(1,Math.floor(xp/1000)+1)),rank=[...KONG_RANKS].reverse().find(r=>level>=r.min)||KONG_RANKS[0],next=KONG_RANKS.find(r=>r.min>level)||null;return{xp,level,rank,next,inLevel:xp-(level-1)*1000,toNext:level*1000-xp,workouts:workouts.length}}