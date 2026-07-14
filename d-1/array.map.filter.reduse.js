const n=[1,2,3,4,5];
const times3=n.map(n=>n*3);

const even=n.filter(n=>n%2==0);

const total=n.reduce((sum,n)=>sum+n,0);

console.log(times3,even,total);