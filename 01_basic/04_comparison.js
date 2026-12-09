//console.log(2 > 1);
//console.log(2 >= 1);
//console.log(2 < 1);
//console.log(2 == 1);
//console.log(2 != 1);

console.log("2" > 1);
console.log("02" > 1);


console.log(null > 0);
console.log(null == 0);
console.log(null >= 0);

//the reason is that for console.log(null>=0); gets true 
//comaparisons (> , < , >= , <=) 
// turn null into "0",while euality checks (=== , ==) don't thats why 
// null>=0 is true (0>=0) ,while null > 0 is false (0 > 0)


console.log(undefined == 0);
console.log(undefined > 0);
console.log(undefined < 0);


 console.log("2" === 2) // strict check //===



