class User {
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`Username: ${this.username}`);
    }

    // 'static' locks this method to the User blueprint itself!
    // Individual users created with 'new' (like hitesh or iphone) are NOT allowed to use it.
    static createId(){
        return `123`
    }
}

const hitesh = new User("hitesh")
// console.log(hitesh.createId()) // ERROR! Because createId() is static, 'hitesh' cannot access it.

class Teacher extends User {
    constructor(username, email){
        super(username)
        this.email = email
    }
}

const iphone = new Teacher("iphone", "i@phone.com")

// ERROR! Even child objects ('iphone') are blocked from calling a static method.
// To run it, you would have to call it directly on the class name itself: User.createId()
console.log(iphone.createId());