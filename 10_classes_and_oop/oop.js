// 1. OBJECT LITERAL: A single, ready-made object holding one user's data and actions.
const user = {
    username: "hitesh",
    loginCount: 8,
    signedIn: true,

    getUserDetails: function(){
        //console.log("Got user details from database");
        // console.log(`Username: ${this.username}`);
        console.log(this); // 'this' means "this current user object right here" (prints all details above)
    }

}



//console.log(user.username)
//console.log(user.getUserDetails());
// console.log(this);


// 2. CONSTRUCTOR FUNCTION: A reusable template/blueprint to create many users without rewriting code.
function User(username, loginCount, isLoggedIn){
    // Left side (this.username) = new property on the object; Right side (username) = value passed in
    this.username = username;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn

    this.greeting = function(){
        console.log(`Welcome ${this.username}`);

    }

    return this // Optional when using 'new' (JavaScript returns the new object automatically)
}

// 3. CREATING INSTANCES WITH 'new':
//  CONSTRUCTOR function calls beccuse of 'new'
// 'new' creates a brand-new, separate copy so userOne and userTwo don't overwrite each other!
// (Without 'new', userTwo would accidentally overwrite userOne's data.)
const userOne = new User("hitesh", 12, true)
const userTwo = new User("ChaiAurCode", 11, false)
console.log(userOne.constructor); // Points back to the blueprint function [Function: User] that built userOne
//console.log(userTwo);