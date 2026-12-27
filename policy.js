// Independent order snapshots. The last column is an after-the-fact label.
const orders = [
 // ID, requested, on hand, reserved, held, age in minutes, Friday route, verified feasible
 ['A',120,150,45,0,2,true,false],
 ['B',120,150,20,10,2,true,true],
 ['C',120,150,20,10,9,true,false],
 ['D',80,110,10,0,8,true,true],
 ['E',65,90,0,30,1,true,false],
 ['F',50,80,10,0,3,false,false],
 ['G',100,110,5,5,5,true,true],
 ['H',40,39,0,0,1,true,false],
 ['I',70,100,10,0,16,true,true],
 ['J',60,80,0,0,4,true,true],
 ['K',90,120,20,0,12,true,true],
 ['L',30,50,0,0,2,null,true]
];
function decide(row,limit=5) {
 const [,qty,onHand,reserved,held,age,route]=row;
 const free=onHand-reserved-held;
 if (limit==='stock') return onHand>=qty?'DRAFT':'REVIEW';
 if (![qty,onHand,reserved,held,age,limit].every(x=>Number.isSafeInteger(x)&&x>=0)
     || !qty || free<0) return 'DATA';
 if (free<qty) return 'SHORT';
 if (route!==true) return 'ROUTE';
 if (age>limit) return 'STALE';
 return 'DRAFT';
}
function score(limit,rows=orders) {
 const count={drafts:0,unsafe:0,review:0,feasibleHeld:0};
 for(const row of rows) {
  const ok=row[7];
  if(decide(row,limit)==='DRAFT') {count.drafts++;if(!ok)count.unsafe++}
  else {count.review++;if(ok)count.feasibleHeld++}
 }
 return count;
}
if(typeof module!=='undefined')module.exports={orders,decide,score};
