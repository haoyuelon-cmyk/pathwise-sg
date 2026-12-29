'use client'
import {paths} from './api/guides'
const fields:Record<string,string[]>={
 'Veterinary medicine':['Biology|Chemistry|Additional Maths','Understand animal physiology and disease.|Build foundations for biochemistry.|Interpret growth charts and experimental results.','Veterinarian|Animal care','Prioritise the NUS Life Sciences and Melbourne DVM pathway if overseas study is feasible. Selection is competitive.|Explore TP Veterinary Technology for practical veterinary nursing and animal handling.','Compare a vet’s responsibilities with a vet technician’s in an animal clinic.'],
 Dentistry:['Chemistry|Biology|Additional Maths','Understand dental materials and reactions.|Learn the foundations of anatomy and tissue health.|Build quantitative reasoning for science.','Biology|Physics','H2 Biology and Chemistry prepare you for anatomy and the NUS BDS science prerequisites.|Choose H2 Physics with Chemistry for an alternative science pairing accepted by NUS Dentistry.','Try modelling a tooth from clay to practise fine motor control.'],
 Medicine:['Chemistry|Biology|Additional Maths','Understand reactions and concentrations used in medicines.|Connect cell processes to how organs work.|Build quantitative skills for science and data interpretation.','Biology|Physics','Pair H2 Biology with H2 Chemistry if you enjoy human systems and lab work.|Choose H2 Physics alongside H2 Chemistry if mechanics and calculations suit you better. Both NUS and NTU accept this science pairing.','Explain how exercise changes heart rate using a graph.'],
 Computing:['Additional Maths|Computing|Physics','Practise functions and logical reasoning for algorithms.|Learn to design, test and debug programs. School Computing is optional preparation.|Model systems and practise solving unfamiliar problems.','Algorithms|Business apps|Hardware','Start with NUS Computer Science for algorithms and theory. Try comparing two ways of sorting data.|Move SMU Computer Science to first place if combining computing with a second major appeals to you. Build a simple inventory app.|Consider Computer Engineering before Computer Science for electronics and embedded systems. Prioritise Physics.','Build a quiz that remembers scores and handles invalid answers.'],
 Law:['English|History|Literature','Write clear arguments and interpret precise wording.|Weigh conflicting accounts and evaluate evidence.|Develop close reading and defend interpretations.','Debate|Casework','Try JC humanities and General Paper. For a second major alongside law, consider SMU Law first.|Explore Law & Management for applied casework. An LLB is a separate step, so keep your English and academic results strong.','Write opposing arguments about a school rule using the same evidence.'],
 Aviation:['English|Physics|Additional Maths','Communicate precise instructions clearly.|Understand forces, pressure and motion.|Practise trigonometry and rate calculations.','Flying|Aircraft design|Airport operations','Focus on pilot training and medical eligibility. An aviation degree alone does not grant a pilot licence.|Put NTU Aerospace Engineering first for aerodynamics and aircraft design.|Put SIT Aviation Management first for scheduling and airline operations.','Compare how two paper plane designs glide and record the distances.'],
 Architecture:['Art|Additional Maths|Physics','Develop visual communication and portfolio sketches.|Work with geometry and scale.|Understand forces and materials.','Sustainable design|Studio design','Start with SUTD Architecture and Sustainable Design for a technology focus.|Explore NUS Architecture for studio-based design.','Redesign your classroom for daylight and airflow at a fixed scale.'],
 Engineering:['Additional Maths|Physics|Chemistry','Model changes using functions.|Analyse circuits, motion and forces.|Understand materials and chemical processes.','Machines|Circuits','Prioritise Mechanical Engineering at NUS or NTU for mechanisms and manufacturing.|Prioritise NTU Electrical and Electronic Engineering or NUS Electrical Engineering for electronics.','Sketch a sensor-controlled fan and explain each component.'],
 Accountancy:['Maths|English|Principles of Accounts','Check ratios and reconcile figures.|Explain findings without ambiguity.|Practise ledgers and financial statements.','Audit|Business decisions','Focus on accountancy and practise finding errors in a ledger.|Compare accountancy with business management if you prefer budgeting and strategy.','Prepare a mock income statement for a school fair stall.'],
 Business:['Maths|English|Humanities','Compare margins and interpret data.|Pitch ideas and write proposals.|Understand markets and consumer behaviour.','Finance|Marketing|Economics','Prioritise quantitative finance modules and H2 Maths preparation.|Look for consumer research and marketing projects in business degrees.|Consider SMU Economics for quantitative policy questions.','Calculate how many sales a small shop needs to break even.'],
 Psychology:['Maths|English|Biology','Prepare for statistics and research methods.|Evaluate studies and write evidence-based arguments.|Explore links between brain and behaviour.','Research|Clinical work','Look for experimental methods and statistics modules at NUS or NTU.|Plan for supervised postgraduate clinical training beyond the bachelor’s degree.','Design a memory experiment and identify two possible sources of bias.'],
 Physiotherapy:['Biology|Physics|English','Understand muscles and joints.|Analyse movement and balance.|Explain exercises clearly.','Sports|Rehabilitation','Study biomechanics and distinguish performance coaching from clinical treatment.|Prioritise SIT Physiotherapy for patient rehabilitation.','Draw how the knee moves during a step.'],
 Nursing:['Biology|English|Chemistry','Understand human systems.|Communicate with patients and colleagues.|Build a foundation for understanding medicines.','Early placements|Degree route','Compare Nanyang and Ngee Ann Polytechnic Nursing for earlier practical experience.|Consider NUS Nursing for a university route.','Explain a basic biology concept in plain language to a friend.'],
 'Life sciences':['Chemistry|Biology|Additional Maths','Understand molecules and reactions.|Study cells and genetics.|Interpret experimental data.','Pharmacy|Lab research','Prioritise NUS Pharmacy for pharmacist training.|Compare NUS Life Sciences and NTU Biological Sciences for laboratory research.','Create a chart comparing two cell types.'],
 Media:['English|Literature|Art','Write for different audiences.|Analyse narrative structure.|Develop visual storytelling.','Journalism|Digital media','Consider NTU Communication Studies for media production and reporting.|Explore NUS Communications and New Media for digital communication.','Produce a one-minute news story and verify every claim.'],
 'Culinary arts':['Nutrition and Food Science|Maths|English','Practise food preparation and safety.|Scale recipes and estimate costs.|Coordinate tasks in a kitchen.','Baking|Restaurant work','Prioritise pastry training with precise measurement and temperature control.|Choose kitchen placements that rotate through preparation and service.','Cost a three-course menu for four people.']
}
export function Plan({a,update,ask,busy}:any){
 const names:string[]=a.topics?.filter((n:string)=>fields[n])||[]
 const name=names.includes(a.field)?a.field:names[0]
 if(!name)return a.live?null:<aside><strong>Which area should we explore?</strong><section>{Object.keys(fields).map(n=><button disabled={busy} key={n} onClick={()=>ask('Explore '+n)}>{n}</button>)}</section></aside>
 const [subjects,reasons,interests,advice,project]=fields[name]
 const row=paths.find(p=>p[1]===name)
 const select=(key:string,i:number)=>{const interest=key==='interest'?i:a.interest;const chosen=key==='route'?i:route;update({[key]:i,preferences:[name,interests.split('|')[interest],routes[chosen]].filter(Boolean).join(' · ')})}
 const buttons=(items:string[],key:string,value:any)=><section>{items.map((item,i)=><button key={item} aria-pressed={value===i} onClick={()=>select(key,i)}>{item}</button>)}</section>
 const physics=(name==='Medicine'||name==='Dentistry')&&a.interest===1
 const list=subjects.split('|')
 if(physics)list[1]='Physics'
 const routes=['JC','Poly','Compare both']
 const route=a.route??(a.stage==='Polytechnic'?1:a.stage==='JC / MI'?0:2)
 const jc=row?.[2].split('|')[1].replace('Biology',physics?'Physics':'Biology')
 return <aside>
 {names.length>1&&<section>{names.map(n=><button key={n} aria-pressed={name===n} onClick={()=>update({field:n,preferences:n,interest:undefined,route:undefined})}>{n}</button>)}</section>}
 <h3>{name} · Subject priorities</h3>
 <small>Ranked by useful skills. Your school may offer different combinations.</small>
 <ol>{list.map((s,i)=><li key={s}><strong>{s}</strong> — {physics&&i===1?'Apply mechanics and quantitative reasoning to physical systems.':reasons.split('|')[i]}</li>)}</ol>
 <strong>Which interests you most?</strong>{buttons(interests.split('|'),'interest',a.interest)}
 {a.interest!=null&&<p aria-live="polite">{advice.split('|')[a.interest]}</p>}
 {row&&<><strong>Which route are you considering?</strong>{buttons(routes,'route',route)}
 <div aria-live="polite">{route!==1&&<p><b>JC example</b> · {jc}. Suits students who prefer academic study and written exams.</p>}
 {route!==0&&<p><b>Poly option</b> · {row[3]}. Suits applied projects and placements. Diploma eligibility varies by degree.</p>}
 {a.interest==null&&<p>{row[5]}</p>}</div></>}
 <p><b>Try this week</b> · {project}</p>
 </aside>
}
