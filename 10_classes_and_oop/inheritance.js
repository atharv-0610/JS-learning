// 1. PARENT CLASS (Base Blueprint): Holds features that ALL users share.
class User {
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`USERNAME is ${this.username}`);
    }
}

// 2. CHILD CLASS ('extends' = Inheritance):
// 'extends User' lets Teacher automatically borrow everything inside User (like username and logMe)
// so you don't have to write that code twice!
class Teacher extends User{
    constructor(username, email, password){
        // 'super(username)' sends 'username' up to the Parent (User) constructor to set it up first.
        // RULE: You MUST call super() BEFORE using 'this' inside a child constructor!
        super(username)
        this.email = email
        this.password = password
    }

    // Extra method that ONLY Teachers have (regular Users cannot use addCourse)
    addCourse(){
        console.log(`A new course was added by ${this.username}`);
    }
}

// 'chai' is a Teacher, so it can use BOTH Teacher methods (addCourse) AND User methods (logMe)
const chai = new Teacher("chai", "chai@teacher.com", "123")

chai.logMe() // Works! Borrowed from the parent User class -> prints "USERNAME is chai"

// 'masalaChai' is just a regular User (NOT a Teacher)
const masalaChai = new User("masalaChai")

masalaChai.logMe() // Works! -> prints "USERNAME is masalaChai"
// masalaChai.addCourse() // ERROR! A parent User does NOT get features from the child Teacher class.

// 3. CHECKING RELATIONSHIP ('instanceof'):
// Checks if 'chai' was built from User (or any child of User). Prints 'true' because Teacher extends User!
console.log(chai instanceof User);