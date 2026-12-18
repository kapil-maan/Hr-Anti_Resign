export const schemas = {
 Employees:['id','name','team','role','tenure','skills','interests','experience','review','hours'],
 Grievances:['id','created','team','category','urgency','description','contact','status','owner'],
 Feedback:['id','created','team','satisfaction','workload','growth','comment'],
 Opportunities:['id','title','team','skills','description'],
 'HR Actions':['id','created','team','title','owner','status']
};
const employees=[
 ['E1','Ananya Rao','Engineering','Frontend Engineer','2 years','React, JavaScript, CSS','Design systems, leadership','3 years','Delivered accessible UI components',42],
 ['E2','Vikram Shah','Engineering','Backend Engineer','1 year','Node.js, SQL, APIs','Architecture','4 years','Reliable API delivery',44],
 ['E3','Meera Iyer','Design','Product Designer','3 years','Figma, Research, CSS','Mentoring','5 years','Strong customer research',39],
 ['E4','Rohan Singh','Operations','Operations Analyst','1 year','Excel, SQL, Analytics','Product analytics','2 years','Improved reporting accuracy',40],
 ['E5','Neha Patel','Engineering','QA Engineer','2 years','Testing, JavaScript, APIs','Automation','3 years','Improved regression coverage',43],
 ['E6','Kabir Das','Design','UX Researcher','2 years','Research, Analytics, Figma','Product strategy','4 years','Insightful interviews',38],
 ['E7','Isha Jain','Operations','HR Coordinator','2 years','Excel, Communication, Research','People analytics','3 years','Supported onboarding',40],
 ['E8','Arjun Bose','Engineering','Full-stack Engineer','3 years','React, Node.js, SQL','Technical leadership','5 years','Mentored teammates',45],
 ['E9','Diya Sen','Design','Visual Designer','1 year','Figma, CSS, Communication','Design systems','2 years','Consistent brand work',39],
 ['E10','Sameer Ali','Operations','Business Analyst','2 years','Analytics, Excel, SQL','Process improvement','4 years','Streamlined reports',41],
 ['E11','Priya Nair','Engineering','Software Engineer','1 year','React, Testing, JavaScript','Automation','2 years','Improved test reliability',43],
 ['E12','Aarav Roy','Design','Design Lead','4 years','Figma, Research, Communication','Mentoring','7 years','Led discovery workshops',41],
 ['E13','Riya Gupta','Design','UX Designer','2 years','Figma, CSS, Research','Product strategy','3 years','Validated prototypes',38],
 ['E14','Dev Kumar','Operations','Operations Associate','1 year','Excel, Communication','People analytics','2 years','Supported process reviews',40],
 ['E15','Sara Khan','Operations','Data Analyst','2 years','SQL, Analytics, Excel','Product analytics','3 years','Created useful dashboards',39]
];
const feedback = [
 ['Engineering',2,5,2,'Workload is difficult and deadlines keep changing.'],['Engineering',2,4,1,'I need a clearer career path.'],['Engineering',3,4,2,'More mentoring would help.'],['Engineering',2,5,2,'Too many simultaneous projects.'],['Engineering',3,4,3,'Would like internal learning opportunities.'],
 ['Design',4,2,4,'Team collaboration is strong.'],['Design',4,3,4,'Good flexibility.'],['Design',5,2,4,'Enjoying research projects.'],['Design',4,3,3,'More structured feedback would help.'],['Design',4,2,4,'Supportive team.'],
 ['Operations',3,3,3,'Processes could be clearer.'],['Operations',4,3,4,'Good support from manager.'],['Operations',3,3,2,'Interested in analytics training.'],['Operations',4,2,3,'Workload is manageable.'],['Operations',3,3,3,'More automation would help.']
];
const row=(table,values)=>Object.fromEntries(schemas[table].map((k,i)=>[k,values[i]??'']));
export function seed(){
 const date=new Date().toISOString();
 return {Employees:employees.map(v=>row('Employees',v)),Feedback:feedback.map((v,i)=>row('Feedback',['F'+(i+1),date,...v])),
 Grievances:[row('Grievances',['GR-DEMO1',date,'Engineering','Workload','High','Several overlapping deadlines are causing stress.','','Open','Unassigned']),row('Grievances',['GR-DEMO2',date,'Operations','Policy','Normal','Unclear process for flexible working hours.','','In progress','HR team']),row('Grievances',['GR-DEMO3',date,'Design','Career growth','Normal','Would appreciate more structured mentoring.','','Resolved','HR team'])],
 Opportunities:[row('Opportunities',['O1','Design Systems Contributor','Design','React, CSS, Figma','Build reusable accessible components.']),row('Opportunities',['O2','People Analytics Project','Operations','SQL, Analytics, Excel','Improve workforce reporting.']),row('Opportunities',['O3','Quality Automation Project','Engineering','JavaScript, Testing, APIs','Create automated quality checks.'])],
 'HR Actions':[row('HR Actions',['A1',date,'Engineering','Review workload allocation','HR team','Open'])]};
}
