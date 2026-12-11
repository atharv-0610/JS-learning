// 1. FUNCTIONS ARE ALSO OBJECTS IN JAVASCRIPT:
// Even though multipleBy5 is a normal function, you can attach properties to it (like .power = 2) just like an object!
function multipleBy5(num){

    return num*5
}

multipleBy5.power = 2

console.log(multipleBy5(5));           // Runs the function -> prints 25
console.log(multipleBy5.power);        // Reads the custom property we attached -> prints 2
console.log(multipleBy5.prototype);    // Prints {} (every function gets an empty prototype box by default)

// 2. CONSTRUCTOR FUNCTION: A reusable blueprint to create user items
function createUser(username, score){
    this.username = username
    this.score = score
}

// 3. ADDING SHARED TOOLS TO THE BLUEPRINT (.prototype):
// Instead of creating a new copy of increment() and printMe() for every single user,
// we put them once on createUser.prototype so all users share them and save memory!
createUser.prototype.increment = function(){
    this.score++ // 'this' means "whichever item called this function" (increases that item's score by 1)
}
createUser.prototype.printMe = function(){
    console.log(`price is ${this.score}`);
}

// 4. WHY THE 'new' KEYWORD IS MANDATORY HERE:
// WITH 'new': Links 'chai' to createUser.prototype, so chai.printMe() works and prints 25!
const chai = new createUser("chai", 25)

// WITHOUT 'new' (BUG!): 'tea' never gets linked to createUser.prototype.
// If you try tea.printMe(), JavaScript will crash with "Cannot read properties of undefined"!
const tea = createUser("tea", 250)

chai.printMe()


/*
Here's what happens behind the scenes when the new keyword is used:

A new object is created: The new keyword initiates the creation of a new JavaScript object.

A prototype is linked: The newly created object gets linked to the prototype property of the constructor function. This means that it has access to properties and methods defined on the constructor's prototype.

The constructor is called: The constructor function is called with the specified arguments and this is bound to the newly created object. If no explicit return value is specified from the constructor, JavaScript assumes this, the newly created object, to be the intended return value.

The new object is returned: After the constructor function has been called, if it doesn't return a non-primitive value (object, array, function, etc.), the newly created object is returned.

*/