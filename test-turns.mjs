import {guide,context} from './app/api/guides.ts'
import assert from 'node:assert/strict'
let prior
function ask(question,expected,absent){
 const result=guide(question,'Secondary',prior)
 assert.match(result.answer,expected)
 assert.doesNotMatch(result.answer,absent)
 prior={...result,question}
}
ask('I want to become a doctor',/Medicine/,/Law/)
ask('What about poly?',/Biomedical/,/H2/)
ask('Without biology?',/Physics/,/Computing/)
ask('Which university for law?',/SMU/,/Medicine/)
ask('What about JC?',/History/,/Medicine/)
ask('How can I become a chef?',/Culinary/,/Law/)
ask('Which university for computer science?',/NTU/,/Culinary/)
assert.equal(context('I want to be a dancer',prior).previous,undefined)
ask('How do I become a dancer?',/specific match/,/algorithms/)
ask('Which university for nursing?',/NUS Nursing/,/algorithms/)
console.log('Conversation tests passed')
