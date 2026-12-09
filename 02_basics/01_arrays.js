// array
// Array was a object and it enables a storing a collection of multiple data iteam in single vairable 
// in JS Arrays are Resizable
// Array elements cannot be accessed using arbitory strings as index
// like starts from 0 

const myArr = [1, 2, 3, 4, 5]
const myHeros = ["Iron-Man" , "Hulk", "Thor"]

const myArr2 =new Array(1, 2, 3, 4, 5, 6)
console.log(myArr[0]);

// Array Methods

myArr.push(6)
myArr.push(7)
myArr.pop(7)
console.log(myArr);

myArr.unshift(9)
myArr.shift()

console.log(myArr.includes(9)); //it checks the given values is avialble or not using true or false
console.log(myArr.indexOf(3)); // its checks and tell the given value is which index has 

const newArr = myArr.join()


console.log(myArr);
console.log(typeof newArr);

// slice , splice

console.log("A", myArr);

const myn1 = myArr.slice(1, 3) // copies a section of the arrays and leaves the original untouched

console.log(myn1);
console.log("B", myArr);

const myn2 = myArr.splice(1, 3) // edits the array in place - we can remove iteams , swap them out and insertne ones and the original arrays change
console.log(myn2);


