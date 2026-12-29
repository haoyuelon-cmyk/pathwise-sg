import {paths,guide} from './api/guides'
const rows=`Science|Marine biologist|Marine Biology|Biology, Chemistry, Geography|Compare reef biodiversity across two habitats|marine biology,marine science
Science|Oceanographer|Ocean Science and Technology|Physics, Maths, Geography|Plot seasonal changes in sea temperature|oceanography,ocean science
Science|Neuroscientist|Neuroscience|Biology, Chemistry, Maths|Compare how different studies measure memory|neuroscience,brain science
Science|Food scientist|Food Technology|Chemistry, Biology, Maths|Explain how ingredients affect the texture of bread|food science,food technology
Science|Astronomer|Astrophysics|Physics, Additional Maths, Computing|Graph the brightness of a variable star|astronomy,astrophysicist,space science
Science|Geologist|Earth Sciences|Geography, Chemistry, Physics|Map how local rock types affect erosion|geology
Science|Meteorologist|Atmospheric Science|Physics, Maths, Geography|Compare a week of rainfall forecasts with observations|meteorology,weather forecaster
Science|Zoologist|Zoology|Biology, Chemistry, Geography|Create a field journal of animal behaviour|zoology,wildlife biologist
Science|Conservation scientist|Environmental Science|Biology, Geography, Maths|Map a habitat and identify threats to it|conservation,ecologist,environmental scientist
Science|Forensic scientist|Forensic Science|Chemistry, Biology, Maths|Compare the reliability of different evidence types|forensics
Science|Geneticist|Genetics|Biology, Chemistry, Maths|Model how traits are inherited using fictional pedigrees|genetics
Tech|Renewable energy engineer|Renewable Energy Engineering|Physics, Additional Maths, Chemistry|Compare rooftop solar output across seasons|renewable energy,solar engineer
Tech|Data scientist|Data Science|Additional Maths, Computing, Economics|Predict bus demand using a public dataset|data analyst,data science
Tech|AI engineer|Computer Science or Artificial Intelligence|Additional Maths, Computing, Physics|Evaluate a classifier on unfamiliar examples|machine learning,artificial intelligence
Tech|Game designer|Game Design or Interactive Media|Computing, Art, Maths|Prototype a puzzle and observe three playtests|game developer,game design
Tech|UX designer|Interaction Design|Art, Computing, English|Redesign a confusing school form and test it|ux design,user experience,ui designer
Tech|Robotics engineer|Mechatronics|Physics, Additional Maths, Computing|Simulate a robot that follows a line|robotics
Tech|Civil engineer|Civil Engineering|Physics, Additional Maths, Geography|Compare bridge shapes using scale drawings|civil engineering
Tech|Biomedical engineer|Biomedical Engineering|Physics, Additional Maths, Biology|Sketch an accessible assistive device|biomedical engineering
Tech|Cybersecurity analyst|Information Security|Computing, Maths, English|Design a privacy checklist for a student app|cybersecurity,cyber security
Society|Urban planner|Urban Studies and Planning|Geography, Maths, Art|Map walking routes to school and redesign one junction|urban planning,town planner
Society|Archaeologist|Archaeology and Anthropology|History, Geography, Biology|Use museum records to reconstruct an object’s history|archaeology,anthropology,anthropologist
Society|Diplomat|International Relations|History, English, Geography|Write a one-page policy brief on a regional issue|international relations,diplomacy
Society|Teacher|Education or a teaching subject|English, Maths, your intended teaching subject|Teach a five-minute lesson and collect feedback|teaching,educator
Society|Social worker|Social Work|English, Humanities, Maths|Map services available to a fictional family|social work
Society|Economist|Economics|Additional Maths, Economics, English|Compare how price changes affect demand|economics
Society|Translator|Translation or Linguistics|English, a second language, Literature|Translate a story for two different audiences|interpreter,linguistics
Business|Actuary|Actuarial Science|Additional Maths, Economics, Computing|Model how uncertainty affects insurance costs|actuarial
Business|Logistics manager|Supply Chain Management|Maths, Geography, Economics|Plan a delivery route under a time constraint|logistics,supply chain
Business|Hotel manager|Hospitality Management|English, Maths, a second language|Plan guest services for a busy weekend|hospitality,tourism
Business|Investment analyst|Finance|Additional Maths, Economics, English|Compare two companies’ annual reports|investment banking,investment banker
Creative|Film director|Film and Television Production|Literature, Art, English|Storyboard and shoot a one-minute scene|filmmaker,film production
Creative|Animator|Animation|Art, Computing, Physics|Animate a bouncing ball with realistic timing|animation
Creative|Fashion designer|Fashion Design|Art, Design and Technology, Maths|Create a garment portfolio with annotated sketches|fashion design
Creative|Music producer|Music Technology|Music, Computing, Physics|Record and mix an original soundscape|music production,sound engineer
Creative|Graphic designer|Visual Communication|Art, English, Computing|Design an event poster in three formats|graphic design
Creative|Industrial designer|Product Design|Design and Technology, Art, Physics|Prototype a more accessible water bottle|product designer
Health|Dietitian|Dietetics|Biology, Chemistry, Maths|Compare how nutrition labels communicate serving sizes|dietetics,nutritionist
Health|Occupational therapist|Occupational Therapy|Biology, English, Physics|Redesign a daily task for someone with limited mobility|occupational therapy
Health|Speech therapist|Speech and Language Therapy|English, Biology, a second language|Compare the sounds used in two languages|speech pathology,speech therapy
Health|Radiographer|Diagnostic Radiography|Physics, Biology, Maths|Compare the principles behind different imaging methods|radiography
Health|Optometrist|Optometry|Physics, Biology, Maths|Model how lenses change the path of light|optometry
Health|Sports scientist|Sport and Exercise Science|Biology, Physics, Maths|Analyse running technique from a slow-motion clip|sports science`.split('\n').map(r=>r.split('|'))
const examples:Record<string,string>={
'Marine biologist':'University of Melbourne · Australia|https://study.unimelb.edu.au/find/courses/major/marine-biology/',
Oceanographer:'HKUST · Hong Kong|https://www.join.hkust.edu.hk/our-programs/school-of-science/ocean-science-and-technology',
Neuroscientist:'UCL · UK|https://www.ucl.ac.uk/life-sciences/study/undergraduate/neuroscience-degrees',
'Food scientist':'Wageningen University · Netherlands|https://www.wur.nl/en/education/bachelor/bachelors-food-technology',
'Renewable energy engineer':'UNSW · Australia|https://www.unsw.edu.au/study/undergraduate/bachelor-of-engineering-honours-renewable-energy',
'Urban planner':'MIT · USA|https://dusp.mit.edu/undergraduate',
Archaeologist:'University of Oxford · UK|https://www.ox.ac.uk/admissions/undergraduate/courses/course-listing/archaeology-and-anthropology',
Actuary:'University of Waterloo · Canada|https://uwaterloo.ca/future-students/programs/actuarial-science',
'Film director':'USC · USA|https://cinema.usc.edu/admissions/procedures/production/firstyearprocedures.cfm'
}
export const catalog=[...rows,...[...paths.map(p=>p[1]),'Culinary arts'].map(n=>['Core fields',n,n,'','', ''])]
export function reference(q:string,stage:string,last:any){
 const text=q.toLowerCase()
 const finds=rows.filter(([,job,, , ,aliases])=>[job,...aliases.split(',')].some(x=>text.includes(x.toLowerCase())))
 if(!finds.length&&/^(what about (the )?(subjects?|poly|jc|universit(y|ies)|degree)|tell me more|how about (poly|jc)|which universit|what subjects|what degree)/i.test(q)&&!/(for|become) /i.test(q))finds.push(...rows.filter(r=>last?.topics?.includes(r[1])))
 if(!finds.length){const result=guide(q,stage,last?{question:last.q,answer:last.answer,topics:last.topics}:undefined);result.answer=result.answer.replace('Built-in guidance · Live AI unavailable','Career guide');return result}
 const links:string[]=[]
 const answer=finds.slice(0,3).map(([group,job,degree,subjects,project])=>{
 const [school,url]=(examples[job]||'').split('|');if(url)links.push(url)
 const uni='**Degree to explore**\n'+degree+(school?' · '+school:'')+'. Compare course modules, placements and final-year projects.'+(group==='Health'?' For clinical work, check professional recognition in the country where you intend to practise.':'')
 const reasons:Record<string,string>={Biology:'understand living systems',Chemistry:'analyse substances and reactions',Physics:'model physical systems',Geography:'interpret spatial and environmental data',Maths:'analyse measurements and uncertainty','Additional Maths':'build mathematical models',Computing:'automate tasks and test ideas',Art:'communicate visually',English:'explain decisions clearly',History:'weigh evidence from competing sources',Economics:'analyse incentives and trade-offs',Literature:'interpret language and storytelling'}
 const list='**Subject priorities**\n'+subjects.split(', ').map((s,i)=>(i+1)+'. '+s+(reasons[s]?' — '+reasons[s]:'')).join('\n')
 const prep='**Try this project**\n'+project+'. Keep a short record of your approach and what you would improve.'
 if(/^subject options/i.test(q))return list+'\n\nFor '+job.toLowerCase()+' preparation, prioritise the first two if your school limits electives. Keep English and Maths strong.'
 if(/^degree options/i.test(q))return uni+'\n\nWhen comparing courses, look for an assessed project like this one. '+project+'.'
 return '**'+job+'**\n\n'+(/universit|degree/i.test(q)||stage==='Polytechnic'?[uni,list,prep]:[list,uni,prep]).join('\n\n')
 }).join('\n\n')
 return {topics:finds.map(r=>r[1]),answer:answer+'\n\nThese are preparation suggestions. Entry rules vary by university and intake.',links,world:true}
}
