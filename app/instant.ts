export function focusOf(q:string){
 const choices:[RegExp,string][]=[[/fieldwork|outdoors|field work/i,'fieldwork'],[/hands.on|project|practical/i,'practical projects'],[/physics/i,'physics'],[/biology|bio\b/i,'biology'],[/math/i,'maths'],[/writing/i,'writing'],[/subject|combi/i,'subject choices'],[/universit|degree/i,'university'],[/poly/i,'polytechnic'],[/\bjc\b|a.level/i,'JC'],[/academic/i,'academic study']]
 return choices.find(([r])=>r.test(q))?.[1]||'career plan'
}
