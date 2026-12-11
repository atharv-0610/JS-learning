class User {
    constructor(email, password){
        // When these run, they secretly trigger the 'set email' and 'set password' methods below!
        this.email = email;
        this.password = password
    }

    // 1. GETTER (Controls what happens when someone READS hitesh.email):
    // Even though the email was saved in lowercase, this automatically turns it into ALL CAPS when read.
    get email(){
        return this._email.toUpperCase()
    }

    // 2. SETTER (Controls what happens when someone SAVES a value to email):
    // WHY THE UNDERSCORE (_email) IS CRITICAL:
    // If you wrote 'this.email = value' here, it would keep calling this setter over and over forever (crash!).
    // Using a slightly different name ('_email') stores the value safely without causing an infinite loop.
    set email(value){
        this._email = value
    }

    // 3. PASSWORD GETTER:
    // Hides the real password ("abc") by adding "hitesh" to the end whenever anyone tries to read it -> "abchitesh"
    get password(){
        return `${this._password}hitesh`
    }

    // 4. PASSWORD SETTER:
    // Stores the original password safely inside '_password'
    set password(value){
        this._password = value
    }
}

const hitesh = new User("h@hitesh.ai", "abc")

// Looks like reading a normal property (no brackets () needed!), which runs 'get email()' -> prints "H@HITESH.AI"
console.log(hitesh.email);