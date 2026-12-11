// 1. OBJECT WITH BUILT-IN GETTER & SETTER (No 'class' or 'new' needed!):
const User = {
    // Underscores (_email, _password) signal "private-style" raw storage so they don't clash with 'email' below
    _email: 'h@hc.com',
    _password: "abc",

    // Runs automatically whenever someone reads .email -> converts '_email' into ALL CAPS
    get email(){
        return this._email.toUpperCase()
    },

    // Runs automatically whenever someone updates .email -> saves the new value into '_email'
    set email(value){
        this._email = value
    }
}

// 2. CREATING A COPY USING Object.create():
// Builds a brand-new object ('tea') that uses 'User' as its template/blueprint (without using the 'new' keyword)
const tea = Object.create(User)

// Looks like reading a normal property, which runs 'get email()' from User -> prints "H@HC.COM"
console.log(tea.email);