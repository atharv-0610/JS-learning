// let myName = "hitesh     "
// let mychannel = "chai     "

// console.log(myName.trueLength);


let myHeros = ["thor", "spiderman"]


let heroPower = {
    thor: "hammer",
    spiderman: "sling",

    getSpiderPower: function(){
        console.log(`Spidy power is ${this.spiderman}`);
    }
}

// 1. ADDING A POWER TO EVERYTHING (Object.prototype):
// In JavaScript, everything (arrays, strings, functions) connects back to 'Object' at the top.
// Adding .hitesh() to Object means EVERY object and array automatically gets this method!
Object.prototype.hitesh = function(){
    console.log(`hitesh is present in all objects`);
}

// 2. ADDING A POWER ONLY TO ARRAYS (Array.prototype):
// Adding .heyHitesh() to Array means ONLY arrays (like myHeros) can use it—plain objects (heroPower) CANNOT.
Array.prototype.heyHitesh = function(){
    console.log(`Hitesh says hello`);
}

// heroPower.hitesh()    // Works! (heroPower is an object)
// myHeros.hitesh()      // Works! (arrays also inherit from Object)
// myHeros.heyHitesh()   // Works! (myHeros is an array)
// heroPower.heyHitesh() // ERROR! (plain objects don't get array methods)

// 3. SHARING FEATURES BETWEEN OBJECTS (Inheritance):

const User = {
    name: "chai",
    email: "chai@google.com"
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    // Old way: Lets TASupport borrow all properties from TeachingSupport
    __proto__: TeachingSupport
}

// Old way (outside the object): Lets Teacher borrow User's name and email
Teacher.__proto__ = User

// Modern clean way: Gives TeachingSupport access to everything inside Teacher (and User too!)
Object.setPrototypeOf(TeachingSupport, Teacher)

// 4. SOLVING THE TOP PROBLEM (Custom String Method):
let anotherUsername = "ChaiAurCode     "

// Creates a custom .trueLength() tool available on ALL text strings in JavaScript
String.prototype.trueLength = function(){
    // 'this' points to whichever string called it (e.g., "ChaiAurCode     " or "hitesh")
    console.log(`${this}`);
    // .trim() cuts off extra spaces at the start/end, then .length counts the real letters
    console.log(`True length is: ${this.trim().length}`);
}

anotherUsername.trueLength() // Prints 11 (ignores the 5 extra spaces)
"hitesh".trueLength()        // Prints 6
"iceTea".trueLength()        // Prints 6