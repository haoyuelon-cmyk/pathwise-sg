const science='Additional Maths, Physics and Chemistry|H2 Maths, Physics and Chemistry with H1 Economics'
const commerce='Additional Maths, English and a humanities subject|H2 Maths, Economics and History with H1 Physics'
const bio='Chemistry, Biology and Additional Maths|H2 Chemistry, Biology and Maths with H1 Economics'
export const paths:[RegExp,string,string,string,string,string][]=[
[/veterinar|\bvet\b|animal doctor/,'Veterinary medicine',bio,'Veterinary Technology at Temasek Polytechnic','NUS Life Sciences offers a competitive concurrent pathway with the University of Melbourne Doctor of Veterinary Medicine. It requires study in Australia. Admission to Life Sciences alone does not secure a DVM place.','For a veterinarian goal, prioritise a qualifying veterinary degree. TP Veterinary Technology prepares you for animal care and veterinary support work. It does not qualify you as a veterinarian.'],
[/dentist|dental|orthodont/,'Dentistry',bio,'Oral Health Therapy at Nanyang Polytechnic','NUS Bachelor of Dental Surgery is the direct local degree. The four years include two preclinical years followed by two clinical years. For A Levels, aim for good H2 passes in Chemistry and either Biology or Physics.','Choose JC for a direct academic route to BDS. NYP Oral Health Therapy prepares you for a separate profession and does not guarantee entry to Dentistry.'],
[/doctor|medicin|medical school|mbbs|surgeon/,'Medicine',bio,'Biomedical Science','NUS Medicine and NTU LKCMedicine both offer an undergraduate MBBS. Neither wins on subject requirements alone.','If medicine is your main goal, I’d choose JC for a direct way to meet both schools’ science requirements.'],
[/comput|software|coding|cyber|programming|data sci|artificial intelligence|\b(ai|cs|it degree)\b|game dev/,'Computing','Additional Maths, Physics and Computing if available|H2 Maths, Physics and Computing with H1 Economics','Information Technology or Cybersecurity','1. NUS Computer Science for algorithms and theory.\n2. NTU Computer Science for computing fundamentals and algorithm design.\n3. SMU Computer Science for combining computing with a second major.','This order prioritises algorithms. For business applications I’d put SMU first.'],
[/\blaw|lawyer|legal/,'Law','English, History and Literature|H2 History, Literature and Economics with H1 Maths','Law & Management','SMU Law for combining an LLB with a second major, or NUS Law for a four-year LLB.','I’d favour JC if you like essay exams. Choose poly if you want to try legal research and casework before committing to a degree.'],
[/pilot|aviation|aerosp|aircraft/,'Aviation',science,'Aerospace Engineering or Aviation Management','NTU Aerospace Engineering for aircraft design. SIT Aviation Management for airline and airport operations.','For flying, prioritise English, Maths and Physics. Neither degree qualifies you to fly commercially. Pilot training and licensing are separate.'],
[/architect|building design/,'Architecture',science,'Architecture','SUTD Architecture and Sustainable Design for technology-led design, or NUS Architecture for architectural studio work.','Add Art or Design & Technology if you can. Sketch a room and redesign it for better daylight to start a portfolio.'],
[/robot|engineer|mechanic|electric/,'Engineering',science,'Mechanical or Electrical & Electronic Engineering','For machines, start with NUS or NTU Mechanical Engineering. For circuits and sensors, choose NTU Electrical and Electronic Engineering or NUS Electrical Engineering.','For robotics, choose mechanical if you like movement and structures, electrical if you prefer sensors and control.'],
[/account|audit/,'Accountancy',commerce,'Accountancy','SMU Accountancy or NTU Accountancy for audit and financial reporting.','Principles of Accounts is useful preparation if offered. Prioritise accounting over general business if you want to audit financial statements.'],
[/business|financ|bank|market|entrepreneur|econom|invest/,'Business',commerce,'Business Studies or Banking & Finance','SMU Business Management for a management focus, NUS Business Administration for a broad business route, or SMU Economics for quantitative policy analysis.','For finance, prioritise Maths. For marketing, build writing and presentation skills alongside data analysis.'],
[/psych|counsell/,'Psychology','Biology, Maths and a humanities subject|H2 Biology, Maths and Economics with H1 Chemistry','Psychology Studies','NUS Psychology or NTU Psychology for behaviour and research.','Prioritise statistics and writing. A psychology bachelor’s alone does not train you as a clinical psychologist.'],
[/physiotherap|rehab/,'Physiotherapy',bio,'Sport & Exercise Science','SIT Physiotherapy is the closest direct match for rehabilitation work.','Choose physiotherapy over general sports science if you want to help patients regain movement.'],
[/nurs/,'Nursing',bio,'Nursing','NUS Nursing for a degree route. For earlier clinical exposure, consider Nursing at Nanyang or Ngee Ann Polytechnic.','I’d choose a nursing diploma if you already want hands-on patient care.'],
[/pharma|biomed|biotech|life science/,'Life sciences',bio,'Biomedical Science or Pharmaceutical Science','NUS Pharmacy for pharmacist training, NUS Life Sciences for biology research, or NTU Biological Sciences for laboratory science.','If you want to dispense medicines, prioritise Pharmacy over Pharmaceutical Science.'],
[/journal|media|communicat|film/,'Media','English, Literature and Art|H2 Literature, History and Economics with H1 Maths','Mass Communication','NTU Communication Studies for a media-focused route or NUS Communications and New Media for digital communication.','Choose poly if producing work for a portfolio matters more to you than essay-based study.']
]
export function context(q:string,prior:unknown){
 const p=typeof prior==='string'?{question:prior.split(' **')[0],answer:'',topics:[]}:prior as any
 const question=typeof p?.question==='string'?p.question.slice(0,600):''
 const answer=typeof p?.answer==='string'?p.answer.slice(0,2200):''
 const before=paths.filter(([,name])=>Array.isArray(p?.topics)&&p.topics.includes(name))
 if(!before.length)before.push(...paths.filter(([re])=>re.test(question.toLowerCase())))
 const current=paths.filter(([re,name])=>q==='Explore '+name||re.test(q.toLowerCase()))
 if(/veterinar|animal doctor/i.test(q)&&current.some(x=>x[1]==='Medicine'))current.splice(current.findIndex(x=>x[1]==='Medicine'),1)
 const related=current.some(x=>before.includes(x))
 const residue=q.toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\b(what|how|which|why|where|when|can|could|should|would|if|do|does|did|is|are|the|a|an|and|or|at|in|my|me|for|to|i|it|this|that|those|these|them|they|there|about|instead|also|then|now|more|tell|please|take|need|want|go|choose|study|pursue|without|with|no|don|t|like|prefer|best|better|top|rank|ranked|compare|vs|versus|of|you|recommend|options?|requirements?|grades?|subjects?|combination|combi|course|programme|degree|school|secondary|sec|h1|h2|level|levels|jc|poly|polytechnic|diplomas?|uni|unis|university|universities|nus|ntu|smu|sutd|sit|singapore|biology|bio|chemistry|chem|physics|maths?|additional|salary|fees?|cutoff|points?|explain|elaborate|one|first|second|third|suitable|still|be|possible|get|into|path|route|from|apply|enter|through|after|different|other)\b/g,'').trim()
 const follow=!!question&&(related||(!current.length&&!residue))
 const matches=current.length?current:follow?before:[]
 return {matches,topics:matches.map(x=>x[1]),follow,previous:follow?{question,answer}:undefined}
}
export function guide(q:string,stage:string,prior:unknown=''){
 const {matches,topics,follow,previous}=context(q,prior)
 const old=previous?.question||''
 const links:string[]=[]
 const sections=matches.slice(0,3).map(([re,name,subjects,poly,uni,why])=>{
 let [sec,jc]=subjects.split('|')
 const parts:string[]=[]
 if(name==='Dentistry')links.push('https://www.dentistry.nus.edu.sg/ug/prospective-students/','https://www.nyp.edu.sg/student/study/schools/health-social-sciences/diploma-oral-health-therapy')
 if(name==='Veterinary medicine')links.push('https://www.dbs.nus.edu.sg/wp-content/uploads/sites/7/2026/03/lsm_cdpunimelbdvm-1.pdf','https://www.tp.edu.sg/t45')
 if(name==='Medicine'){
 links.push('https://medicine.nus.edu.sg/prospective-students/nus-medicine-pre-requisites/','https://www.ntu.edu.sg/education/undergraduate-programme/bachelor-of-medicine-and-bachelor-of-surgery-%28mbbs%29')
 if(/physic|without bio|no bio|don.t like bio/i.test(q+' '+old)){jc=jc.replace('Biology','Physics');sec=sec.replace('Biology','Physics')}
 parts.push('Biology is optional for these A Level routes. NUS requires a good H2 Chemistry pass and an H2 pass in Biology or Physics. NTU requires H2 passes in Chemistry and either Biology or Physics. Only selected poly diplomas qualify.')
 }
 if(name==='Computing'){
 links.push('https://www.comp.nus.edu.sg/programmes/ug/focus/algo/','https://www.ntu.edu.sg/education/undergraduate-programme/bachelor-of-computing-in-computer-science','https://admissions.smu.edu.sg/programmes/school-computing-and-information-systems')
 if(/without|no |don.t|cannot/i.test(q))parts.push('If Computing isn’t offered, keep Maths and consider Chemistry in place of Computing. Practise programming with a small project such as a study planner.')
 }
 if(name==='Law')links.push('https://law.nus.edu.sg/study/undergraduate-programmes/bachelor-of-laws/admission-requirements/','https://law.smu.edu.sg/llb')
 const route='**JC** • '+jc+'.'
 const diploma='**Poly** • Explore a diploma in '+poly+'.'
 const options='**University options**\n'+uni
 const secondary='**Secondary** • Prioritise '+sec+'.'
 const focus=/universit|\buni\b|rank|degree|best school/i.test(q)
 const title='**'+name+'**\n'
 if(/salary|fees?|cut.?off|how much|income|pay\b/i.test(q))return title+'I don’t have verified figures for that question while live AI is offline. I can compare the subjects, diplomas or degree options for '+name.toLowerCase()+'.'
 if(name==='Medicine'&&/chem|bio|physic|requirements?/i.test(q))return title+parts[0]+'\n\n'+route
 if(focus||/\b(nus|ntu|smu|sit|sutd|unis?)\b/i.test(q))return title+uni+(name==='Computing'?'\n\n'+why:'')
 if(/poly|diploma/i.test(q))return title+(/\bjc\b/i.test(q)?route+'\n\n':'')+diploma+'\n\n'+(name==='Medicine'?'Choose a diploma accepted by the medical school. A biomedical science course alone does not guarantee eligibility.':why)
 if(/\bjc\b|a.level|\bh[12]\b/i.test(q))return title+route+'\n\n'+(parts[0]||why)
 if(/secondary|sec [12]|subject|combi/i.test(q))return title+secondary+'\n\n'+route+'\n\n'+options
 if(follow)return title+(parts[0]||why)+'\n\nWhich detail would help most — secondary subjects, JC, poly or university options?'
 const pick=/poly/i.test(q)&&!/\bjc\b/i.test(q)?diploma:/\bjc\b|a.level/i.test(q)?route:stage==='Secondary'?secondary:stage==='Polytechnic'?options:route
 return '**'+name+'**\n'+[...new Set([focus?options:pick,...parts,why,...(stage==='Secondary'?[secondary]:[]),route,diploma,options])].join('\n\n')
 })
 if(!sections.length){
 if(/chef|culinary|baking/i.test(q))sections.push('**Culinary arts**\nFor a chef role, prioritise hands-on kitchen training. At secondary school, consider Nutrition and Food Science if offered. After secondary school, compare culinary training and apprenticeships by kitchen time, placement opportunities and the type of cooking you want to learn.')
 else if(/univer|\buni\b|rank|degree/i.test(q))sections.push('**Which Singapore university fits you?**\nFor computing theory, start with NUS Computer Science. For aircraft design, NTU Aerospace Engineering. For business, SMU Business Management. For rehabilitation, SIT Physiotherapy. For sustainable building design, SUTD Architecture and Sustainable Design.\n\nWhich course or career should I compare?')
 else if(/poly|\bjc\b/i.test(q))sections.push('**JC or poly?**\nChoose JC if you enjoy academic subjects and want more time to specialise. Choose poly if you already like a field and want projects and internships. For example, for software development you could take H2 Maths at JC or an IT diploma at poly. Which career interests you?')
 else sections.push('**Let’s narrow it down**\nI don’t have a specific match for that question yet. Which activity sounds most like you?\n\n• Building apps → Computing\n• Designing machines → Engineering\n• Helping patients → Medicine, Nursing or Physiotherapy\n• Debating → Law\n• Understanding people → Psychology\n• Working with money → Finance or Accountancy\n\nType a field above or compare two, such as “medicine vs nursing”.')
 }
 if(!topics.length&&/chef|culinary|baking/i.test(q))topics.push('Culinary arts')
 return {topics,answer:'**Built-in guidance · Live AI unavailable**\n\n'+sections.join('\n\n')+'\n\nSubject examples depend on school offerings. Programme comparisons reflect fit, not official rankings.',links}
}
