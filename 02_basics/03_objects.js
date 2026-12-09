// Singleton

//const { use } = require("react");

// const { use } = require("react");

// object literals
// Object.create //its a constructor way to create a object and alos creats a singleton

const mysym = Symbol("Key1")

const user = {
    name: "Atharv",
    age: 20,
    location: "Vita",
    Email: "demo@gmail.com",
    isLoggedIn: false,
    LastLoginDays: ["Wed", "Fri"],
    [mysym]: "1244545454534" // for symbol refer we can use [] brackets 
}

console.log(user);
console.log(user["Email"]);
console.log(user[mysym]);

user.Email = "test@test.com"
Object.freeze(user)
user.Email = "demo@gemini.com"
console.log(user);

user.greeting = function(){
    console.log("hello JS User");
}
console.log(user.greeting());

user.greeting2 = function(){
    console.log('hello JS User, ${this.name}');
}
console.log(user.greeting2());