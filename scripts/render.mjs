import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
export function render(data) {
  const out = {};
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
  const projects = [
    ['dashhub','DashHub','PC control decks','Python / TypeScript / Tauri','DashHub'],
    ['epitime','EpiTime','Student life at EPITA','React / Expo / TypeScript','EpiTime'],
    ['portfolio','Portfolio','Creative development','Next.js / GSAP / TypeScript','portfolio-2026'],
    ['workshop','WorkshopRessources','Game resources & tutorials','PHP / JavaScript / MySQL','WorkshopRessourcesPHP']
  ];
  for (const mode of ['light','dark']) {
    const dark = mode === 'dark', bg = dark?'#161b22':'#f6f8fa', fg=dark?'#f0f6fc':'#1f2328', muted=dark?'#aab4c0':'#505a66', border=dark?'#30363d':'#d0d7de', accent=dark?'#ff8177':'#b42318', tint=dark?'#39252a':'#ffe4e1', paper=dark?'#0d1117':'#ffffff';
    const rect=(x,y,w,h,fill=paper,r=8,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
    const txt=(x,y,s,size=18,color=fg,weight=400)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}">${esc(s)}</text>`;
    const line=(d,color=border,w=1.5,cls='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" class="${cls}"/>`;
    const svg=(h,title,body,style='')=>`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="${h}" viewBox="0 0 720 ${h}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title><style>text{font-family:Arial,Helvetica,sans-serif}${style}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>${rect(.5,.5,719,h-1,bg,12,border)}${body}</svg>\n`;
    const save=(name,h,title,body,style)=>{out[`${name}-${mode}.svg`]=svg(h,title,body,style)};
    const pill=(x,y,s,kind=false)=>{const w=String(s).length*9.3+24;return rect(x,y,w,28,kind?tint:paper,6,kind?'none':border)+txt(x+10,y+19,s,17,kind?accent:muted,600)};
    const links=(x,y)=>line(`M${x} ${y+12}l12 -12m-9 0h9v9`,accent,2);
    let hero=txt(28,66,'Alexis',50,fg,700)+txt(28,119,'Thierry-Bellefond',47,fg,700)+txt(30,153,'Full-stack developer / Engineering student',19,muted)+txt(30,184,'EPITA · AXA · France',18,accent,600);
    hero+=line('M510 24v44l40 40h146M510 194v-46l40-40M610 24v30l-60 54M610 194v-32l-60-54',border,2)+line('M510 24v44l40 40h146',accent,2.4,'signal')+line('M510 194v-46l40-40',accent,2.4,'signal')+rect(532,90,36,36,tint,9)+rect(543,101,14,14,accent,3);
    save('hero',220,'Alexis Thierry-Bellefond, full-stack developer and engineering student',hero,'.signal{stroke-dasharray:20 360;animation:flow 3.2s ease-out 2 both}@keyframes flow{from{stroke-dashoffset:380}to{stroke-dashoffset:0}}');
    for (const [id,name,subtitle,stack,repo] of projects) {
      const p=data.projects[repo], h=id==='dashhub'?200:178;
      let body=txt(25,49,name,id==='workshop'?32:37,fg,700)+txt(26,79,subtitle,21,muted)+txt(26,105,stack,18,muted);
      if(p.stars>0 || p.release) {
        const starLabel=`${p.stars} ${p.stars===1?'star':'stars'}`;
        body+=pill(26,125,starLabel,true);
        if(p.release) body+=pill(26+starLabel.length*9.3+36,125,p.release.length>18?p.release.slice(0,17)+'…':p.release);
      } else body+=pill(26,125,id==='portfolio'?'Personal website':'Resource library');
      const x=457,y=26;
      if(id==='dashhub'){
        body+=rect(x,y,224,132,paper,12,border)+rect(x+10,y+10,204,16,tint,4)+rect(x+10,y+36,62,38,bg,6,border)+rect(x+81,y+36,62,38,bg,6,border)+rect(x+152,y+36,62,38,tint,6)+rect(x+10,y+84,98,38,bg,6,border)+rect(x+118,y+84,96,38,bg,6,border);
        body+=line(`M${x+24} ${y+55}h34m-25 -9v18m18 -14v10`,accent,2)+line(`M${x+96} ${y+60}l10 -12 8 9 10 -15`,muted,2)+line(`M${x+178} ${y+46}v18l13-9Z`,accent,2)+line(`M${x+22} ${y+101}h72m-36 -6v12M${x+130} ${y+101}h72m-20 -6v12`,muted,2)+line(`M${x+83} ${y+142}h58`,border,3);
      } else if(id==='epitime'){
        body+=rect(x,y,224,126,paper,10,border)+txt(x+13,y+23,'Week view',13,muted,600);
        for(let i=0;i<5;i++){body+=line(`M${x+13+i*40} ${y+34}v77`,border,1);body+=rect(x+17+i*40,y+39+(i%3)*13,31,28,i===2?tint:bg,4,i===2?accent:border);body+=rect(x+17+i*40,y+83-(i%2)*8,31,21,bg,4,border)}
      } else if(id==='portfolio'){
        body+=rect(x,y,224,126,paper,10,border)+line(`M${x} ${y+21}h224`,border)+rect(x+12,y+9,6,6,accent,3)+rect(x+24,y+9,6,6,border,3)+txt(x+14,y+50,'Selected work',19,fg,700)+rect(x+14,y+63,85,49,tint,5)+rect(x+108,y+63,102,49,bg,5,border)+line(`M${x+123} ${y+78}h71m-71 10h45m-45 10h58`,muted,1.5);
      } else {
        body+=rect(x,y,224,126,paper,10,border)+txt(x+13,y+24,'Resource library',13,muted,600);
        for(let i=0;i<3;i++){let a=x+12+i*68;body+=rect(a,y+36,62,68,bg,5,border)+rect(a+6,y+42,50,31,i===0?tint:paper,4)+line(`M${a+13} ${y+64}l12 -13 9 9 8 -6 8 10`,i===0?accent:muted,1.5)+line(`M${a+8} ${y+82}h42m-42 9h30`,muted,1.5)}
      }
      body+=links(689,13);
      save(id,h,`${name}: ${subtitle}. ${p.stars>0?p.stars+' stars':'public repository'}${p.release?', release '+p.release:''}`,body);
    }
    let activity=txt(26,39,'Public project activity',27,fg,700)+txt(26,64,'28 days · authored commits on selected default branches',15,muted);
    const days=data.days, max=Math.max(1,...days.map(d=>d.count));
    for(let i=0;i<days.length;i++){const d=days[i],x=26+i*24,h=d.count?Math.max(4,Math.round(54*d.count/max)):0;activity+=rect(x,82,18,54,paper,3,border);if(h)activity+=`<g class="activity-bar" style="animation-delay:${i*35}ms">${rect(x,136-h,18,h,accent,3)}</g>`}
    const total=days.reduce((a,b)=>a+b.count,0);activity+=txt(26,159,days[0].date,13,muted)+txt(291,159,`${total} commits${data.truncated?' (partial)':''}`,15,fg,600)+txt(598,159,days.at(-1).date,13,muted);
    save('activity',177,`Public project activity: ${total} authored commits${data.truncated?' (partial)':''} from ${days[0].date} to ${days.at(-1).date}`,activity,'.activity-bar{animation:rise .75s cubic-bezier(.16,1,.3,1) both}@keyframes rise{from{opacity:.55}to{opacity:1}}');
  }
  return out;
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const data = JSON.parse(readFileSync(new URL('../data/profile.json', import.meta.url),'utf8'));
  const assets = new URL('../assets/',import.meta.url); mkdirSync(assets,{recursive:true});
  for(const [name,svg] of Object.entries(render(data))) writeFileSync(new URL(name,assets),svg);
}
