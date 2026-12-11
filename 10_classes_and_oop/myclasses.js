// 1. MODERN WAY (ES6 Class): A neat, easy-to-read blueprint for creating users.
class User {
    // 'constructor' runs automatically the moment you type 'new User(...)' to set up the user's details
    constructor(username, email, password){
        this.username = username;
        this.email = email;
        this.password = password
    }

    // Methods inside a class (no 'function' keyword needed!)
    encryptPassword(){
        return `${this.password}abc` // Adds "abc" to the end of the password
    }
    changeUsername(){
        return `${this.username.toUpperCase()}` // Turns the username into ALL CAPS
    }

}

const chai = new User("chai", "chai@gmail.com", "123")

console.log(chai.encryptPassword()); // Prints "123abc"
console.log(chai.changeUsername());  // Prints "CHAI"

// 2. WHAT JAVASCRIPT ACTUALLY DOES BEHIND THE SCENES:
// JavaScript doesn't really have classes—it converts the 'class' above into a normal function + .prototype!
function User(username, email, password){
    this.username = username;
    this.email = email;
    this.password = password
}

// Each method you wrote inside the class is secretly placed onto User.prototype to save memory
User.prototype.encryptPassword = function(){
    return `${this.password}abc`
}
User.prototype.changeUsername = function(){
    return `${this.username.toUpperCase()}`
}


const tea = new User("tea", "tea@gmail.com", "123")

console.log(tea.encryptPassword()); // Prints "123abc"
console.log(tea.changeUsername());  // Prints "TEA"