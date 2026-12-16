import {runBatchSimulation} from './headless.ts'
import {state} from '../src/engine/state.ts'
let out=[]
for(let i=+(process.argv[2]||1);i<+(process.argv[2]||1)+25;i++){
 let seed=i;Math.random=()=> (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296
 let r=await runBatchSimulation({runs:1,maxLevel:80,policy:'heuristic',tierPreference:'any'})
 out.push({seed:i,level:r.avgLevelReached,won:r.wins,abilities:state.hero.abilities.length})
}
console.log(JSON.stringify({out,mean:out.reduce((s,x)=>s+x.level,0)/25,reach15:out.filter(x=>x.level>=15).length,three:out.filter(x=>x.abilities===3).length,reach30:out.filter(x=>x.level>=30).length,wins:out.reduce((s,x)=>s+x.won,0)}))
