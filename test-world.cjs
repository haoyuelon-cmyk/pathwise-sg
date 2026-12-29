const {catalog,reference}=require('./app/world.ts')
const assert=require('node:assert/strict')
for(const [,name] of catalog){
 const a=reference('Explore '+name,'Secondary')
 assert(a.topics.includes(name),name)
 if(a.world)assert.notEqual(a.answer,reference('Degree options for '+name,'Secondary',a).answer)
}
console.log(catalog.length,'careers passed')
