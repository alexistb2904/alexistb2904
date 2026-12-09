import { writeFileSync } from 'node:fs';
const owner='alexistb2904', repos=['DashHub','EpiTime','portfolio-2026','WorkshopRessourcesPHP'];
const token=process.env.GITHUB_TOKEN;
async function api(path, optional=false) {
  const response=await fetch('https://api.github.com'+path,{headers:{Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','User-Agent':'profile-generator',...(token?{Authorization:`Bearer ${token}`}:{})},signal:AbortSignal.timeout(30000)});
  if(optional && response.status===404) return null;
  if(!response.ok) throw new Error(`GitHub API ${response.status}: ${path}`);
  return response.json();
}
const end=new Date(); end.setUTCHours(0,0,0,0);
const days=Array.from({length:28},(_,i)=>({date:new Date(+end-(27-i)*86400000).toISOString().slice(0,10),count:0}));
const byDate=new Map(days.map(d=>[d.date,d]));
const projects={}; let truncated=false;
for(const repo of repos){
  const base=`/repos/${owner}/${repo}`;
  const meta=await api(base); if(meta.private) throw new Error('Refusing to publish private repository data');
  const release=['DashHub','EpiTime'].includes(repo)?await api(base+'/releases/latest',true):null;
  projects[repo]={stars:meta.stargazers_count,release:release?.tag_name??null};
  for(let page=1;page<=10;page++){
    const commits=await api(base+`/commits?author=${owner}&since=${days[0].date}T00:00:00Z&per_page=100&page=${page}`);
    for(const commit of commits){const d=byDate.get(commit.commit.author.date.slice(0,10));if(d)d.count++;}
    if(commits.length<100)break;
    if(page===10)truncated=true;
  }
}
writeFileSync(new URL('../data/profile.json',import.meta.url),JSON.stringify({projects,days,truncated},null,2)+'\n');
