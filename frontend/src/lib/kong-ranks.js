export const KONG_RANKS=[
{id:'baby',name:'Baby Kong',min:1,max:4,color:'#d8b45a',image:'./ranks/portraits/baby.webp'},
{id:'rozruch',name:'Kong Rozruch',min:5,max:9,color:'#cd8a42',image:'./ranks/portraits/rozruch.webp'},
{id:'zakwas',name:'Kong Zakwas',min:10,max:14,color:'#e49b43',image:'./ranks/portraits/zakwas.webp'},
{id:'napompowany',name:'Kong Napompowany',min:15,max:19,color:'#e11d48',image:'./ranks/portraits/napompowany.webp'},
{id:'silacz',name:'Kong Siłacz',min:20,max:24,color:'#c92b2b',image:'./ranks/portraits/silacz.webp'},
{id:'zelazny',name:'Kong Żelazny',min:25,max:29,color:'#8b9aa8',image:'./ranks/portraits/zelazny.webp'},
{id:'bestia',name:'Kong Bestia',min:30,max:34,color:'#f97316',image:'./ranks/portraits/bestia.webp'},
{id:'kungfu',name:'Kong-Fu',min:35,max:39,color:'#0891b2',image:'./ranks/portraits/kungfu.webp'},
{id:'tytan',name:'Kong Tytan',min:40,max:44,color:'#eab308',image:'./ranks/portraits/tytan.webp'},
{id:'machinen',name:'Kong Machinen',min:45,max:49,color:'#ef4444',image:'./ranks/portraits/machinen.webp'},
{id:'rutyniarz',name:'Kong Rutyniarz',min:50,max:54,color:'#a58b38',image:'./ranks/portraits/rutyniarz.webp'},
{id:'weteran',name:'Kong Weteran',min:55,max:59,color:'#d6a64c',image:'./ranks/portraits/weteran.webp'},
{id:'berserker',name:'Kong Berserker',min:60,max:64,color:'#c026d3',image:'./ranks/portraits/berserker.webp'},
{id:'kolos',name:'Kong Kolos',min:65,max:69,color:'#9ca3af',image:'./ranks/portraits/kolos.webp'},
{id:'potwor',name:'Kong Potwór',min:70,max:74,color:'#dc2626',image:'./ranks/portraits/potwor.webp'},
{id:'legendarny',name:'Kong Legendarny',min:75,max:79,color:'#eab308',image:'./ranks/portraits/legendarny.webp'},
{id:'alfa',name:'Kong Alfa',min:80,max:84,color:'#eab308',image:'./ranks/portraits/alfa.webp'},
{id:'krol-dzungli',name:'Kong Król Dżungli',min:85,max:89,color:'#65a30d',image:'./ranks/portraits/krol-dzungli.webp'},
{id:'mityczny',name:'Kong Mityczny',min:90,max:98,color:'#8b5cf6',image:'./ranks/portraits/mityczny.webp'},
{id:'sztrong',name:'KONG SZTRONG',min:99,max:99,color:'#fbbf24',image:'./ranks/portraits/sztrong.webp'}
];
export const xpForWorkout=w=>{const rows=Array.isArray(w?.entries)?w.entries:Array.isArray(w?.exercises)?w.exercises:[];const sets=rows.reduce((n,r)=>n+(Array.isArray(r?.sets)?r.sets.filter(s=>s&&(s.done||s.completed||s.w!=null||s.weight!=null||s.reps!=null)).length:0),0);return 500+Math.min(sets,40)*25};
export const kongProgress=S=>{const workouts=Array.isArray(S?.workouts)?S.workouts:[],xp=workouts.reduce((n,w)=>n+xpForWorkout(w),0),level=Math.min(99,Math.max(1,Math.floor(xp/1000)+1)),rank=[...KONG_RANKS].reverse().find(r=>level>=r.min)||KONG_RANKS[0],next=KONG_RANKS.find(r=>r.min>level)||null;return{xp,level,rank,next,inLevel:xp-(level-1)*1000,toNext:level*1000-xp,workouts:workouts.length}}