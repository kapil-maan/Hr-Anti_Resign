import { randomUUID } from 'node:crypto';
export const id=(prefix)=>prefix+'-'+randomUUID().replace(/-/g,'').slice(0,20).toUpperCase();
export const now=()=>new Date().toISOString();
export const clean=(v,max=1000)=>String(v??'').trim().slice(0,max);
export const teams=['Engineering','Design','Operations'];
export function category(text){
 const s=text.toLowerCase();
 const categories=[['Workload',/workload|deadline|overwork|hours|burnout|simultaneous projects/],['Career growth',/promotion|career|mentor|growth|training/],['Compensation',/salary|pay|compensation|bonus/],['Workplace conduct',/bully|harass|discrimination|threat|retaliat/],['Policy',/policy|leave|flexible|benefit/]];
 return {category:categories.find(([,r])=>r.test(s))?.[0]||'Other',urgency:/harass|threat|unsafe|retaliat|bully|discrimination/.test(s)?'High':'Normal'};
}
export function insights(feedback){
 return teams.map(team=>{
  const rows=feedback.filter(f=>f.team===team);
  if(rows.length<5)return {team,count:rows.length,hidden:true};
  const avg=k=>+(rows.reduce((sum,r)=>sum+Number(r[k]),0)/rows.length).toFixed(1);
  const satisfaction=avg('satisfaction'),workload=avg('workload'),growth=avg('growth');
  const themes=Object.entries(rows.reduce((acc,r)=>{if(String(r.comment||'').trim()){const k=category(String(r.comment)).category;acc[k]=(acc[k]||0)+1;}return acc;},{})).filter(([,count])=>count>=2).map(([theme,count])=>({theme,count})); const concerns=[];if(workload>=4)concerns.push('High workload');if(growth<=2.5)concerns.push('Limited career growth');if(satisfaction<=2.8)concerns.push('Low satisfaction');
  return {team,count:rows.length,satisfaction,workload,growth,concerns,themes,level:concerns.length?'Needs attention':'Stable',action:workload>=4?'Review project deadlines and workload with the team.':growth<=2.5?'Offer a team career-development discussion.':satisfaction<=2.8?'Invite voluntary listening sessions.':'Continue regular check-ins.'};
 });
}
export function matches(employees,opportunities){
 const split=s=>String(s).toLowerCase().split(',').map(x=>x.trim()).filter(Boolean);
 return opportunities.map(o=>({...o,candidates:employees.map(e=>{const matched=split(o.skills).filter(x=>split(e.skills).includes(x));return {id:e.id,name:e.name,role:e.role,skills:matched,interest:e.interests,experience:e.experience,review:e.review};}).filter(e=>e.skills.length>0).sort((a,b)=>a.name.localeCompare(b.name))}));
}
export function policyFallback(question,policy){
 const sections=policy.split(/\n## /).slice(1);const words=question.toLowerCase().match(/[a-z]+/g)||[];
 const aliases={holiday:'leave',vacation:'leave',time:'hours',pay:'compensation',insurance:'benefits',complaint:'grievances',job:'career'};
 const section=sections.map(s=>({s,score:words.filter(w=>w.length>3&&(s.split('\n')[0].toLowerCase().includes(w)||s.split('\n')[0].toLowerCase().includes(aliases[w]||'__'))).length})).sort((a,b)=>b.score-a.score)[0];
 return section?.score?section.s.replace(/^([^\n]+)\n/,'According to the sample policy — $1:\n'):'I could not find an answer in the company policy. Please contact HR for clarification.';
}


