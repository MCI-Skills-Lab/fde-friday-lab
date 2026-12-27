const {orders,decide,score}=require('./policy');
const assert=require('node:assert/strict');
for (const t of ['stock',5,15]) console.log(t,score(t));
assert.deepEqual(score(5),{drafts:3,unsafe:0,review:9,feasibleHeld:4});
assert.deepEqual(score(15),{drafts:6,unsafe:1,review:6,feasibleHeld:2});
assert.deepEqual(score('stock'),{drafts:11,unsafe:4,review:1,feasibleHeld:0});
assert.equal(decide(orders[6],5),'DRAFT');
assert.equal(decide(orders[6],4),'STALE');
assert.equal(decide(orders[11],5),'ROUTE');
assert.equal(decide(['x',1,1,-1,0,1,true]),'DATA');
for(const row of orders) for(let i=0;i<=20;i++)
 assert.equal(decide(row,i),decide(row.slice(0,7),i));
for(let t=0;t<=20;t++) assert.ok(score(t).review>6 || score(t).unsafe>0);
assert.deepEqual(score(8),{drafts:4,unsafe:0,review:8,feasibleHeld:3});
assert.deepEqual(score(9),{drafts:5,unsafe:1,review:7,feasibleHeld:3});
console.log('All checks passed');
