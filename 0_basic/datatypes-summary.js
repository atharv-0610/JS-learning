// primitive 

// 7 types : Strings, Number, Boolean, Null , Undefined, Symbol, BigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

const bigNumber = 7334342424242n

//Reference (Non-Primitive) 

// Array , Objects, functions

const heros = ["Atharv" , "John" , "Wwick"]
let myObj = {
    name: "atharv",
    age : 22,
}

const myFunction = function(){
    console.log("Hello World");
}

console.log(typeof myFunction);


//*************** Memory ***************//

// Stack (primitive) , Heap (Non-Primitive)

let myYoutubename = "Atharv.com"

let anothername = myYoutubename
anothername = "SOC"

console.log(myYoutubename);
console.log(anothername);

let userOne = {
    email: "user@google.com",
    upi: "demo@hdfc"
}

let userTwo = userOne

userTwo.email = "user1@google.com"

console.log(userOne.email);
console.log(userTwo.email);



// in stack when any functions runs through so its get a copy for refrences not the original file

// in heap when we want refrence in heap so it can give us a original values as refrencess not an a copy like stack 