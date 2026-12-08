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