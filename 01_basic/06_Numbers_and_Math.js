const score = 400
//console.log(score);

const balance = new Number(100)
//console.log(balance);

//console.log(balance.toString().length);
//console.log(balance.toFixed(2));

const otherNumber = 123.8966
//console.log(otherNumber.toPrecision(3));

const hundreds = 100000
//console.log(hundreds.toLocaleString('en-IN'));


//*************************** MATHS ****************************/

// console.log(Math);
//console.log(Math.abs(-4)); //taking only absoulte values , and -ve values going to +ve 
// console.log(Math.round(4.3)); //round-off the values like 4.3=4, and 4.6 =5
// console.log(Math.ceil(4.2)); // choosing the top values ex 4.2 = 5 
// console.log(Math.floor(4.9)); //choosing the lower values ex 4.2=4
// console.log(Math.min(4, 3, 6, 8, 7)); //choosing the minimum values from array 
// console.log(Math.max(11, 44, 5, 8, 99)); //choosing the highst values from array 

console.log(Math.random()); // always gets the values between 0 and 1
console.log((Math.random()*10) + 1);
console.log(Math.floor(Math.random()*10) + 1);

const min = 10
const max = 20 

console.log(Math.floor(Math.random() * (max - min + 1)) + min )




