// OLD WAY OF WRITING GETTERS & SETTERS (Before modern 'class' existed):
function User(email, password){
    // Stores the raw values safely with underscores so they don't clash with 'email' and 'password' below
    this._email = email;
    this._password = password

    // Attaches a custom 'email' property onto 'this' (the new user object) with get & set rules
    Object.defineProperty(this, 'email', {
        get: function(){
            // Runs whenever someone reads chai.email -> returns it in ALL CAPS
            return this._email.toUpperCase()
        },
        set: function(value){
            // Runs whenever someone changes chai.email -> saves the new value into _email
            this._email = value
        }
    })

    // Does the exact same thing for 'password'
    Object.defineProperty(this, 'password', {
        get: function(){
            return this._password.toUpperCase()
        },
        set: function(value){
            this._password = value
        }
    })

}

const chai = new User("chai@chai.com", "chai")

// Looks like reading a normal property, which triggers 'get' above -> prints "CHAI@CHAI.COM"
console.log(chai.email);