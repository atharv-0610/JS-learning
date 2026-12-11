// 1. BASIC PROMISE: Think of a Promise as a receipt for a task that will finish in the future.
const promiseOne = new Promise(function(resolve, reject){
    //Do an async task
    // DB calls, cryptography, network
    setTimeout(function(){
        console.log('Async task is compelete');
        resolve() // Tells JavaScript: "The task succeeded! Now run .then()"
    }, 1000)
})

// .then() waits until resolve() is called above, and then runs
promiseOne.then(function(){
    console.log("Promise consumed");
})

// 2. SHORTER WAY: Creating a Promise and attaching .then() directly without saving it in a variable
new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log("Async task 2");
        resolve()
    }, 1000)

}).then(function(){
    console.log("Async 2 resolved");
})

// 3. PASSING DATA: Whatever you put inside resolve(...) gets sent straight to .then(...)
const promiseThree = new Promise(function(resolve, reject){
    setTimeout(function(){
        resolve({username: "Chai", email: "chai@example.com"})
    }, 1000)
})

promiseThree.then(function(user){
    console.log(user); // Receives the object passed into resolve()
})

// 4. HANDLING ERRORS & CHAINING (.then / .catch / .finally):
const promiseFour = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true
        if (!error) {
            resolve({username: "hitesh", password: "123"}) // Runs if everything goes right
        } else {
            reject('ERROR: Something went wrong') // Runs if something fails -> jumps straight to .catch()
        }
    }, 1000)
})

 promiseFour
 .then((user) => {
    console.log(user);
    return user.username // Passes this value down to the NEXT .then()
}).then((username) => {
    console.log(username);
}).catch(function(error){
    console.log(error); // Catches the message from reject() when error = true
}).finally(() => console.log("The promise is either resolved or rejected")) // Always runs at the end, pass or fail

// 5. MODERN WAY (async / await): Same thing as .then/.catch, just reads like normal top-to-bottom code
const promiseFive = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true
        if (!error) {
            resolve({username: "javascript", password: "123"})
        } else {
            reject('ERROR: JS went wrong')
        }
    }, 1000)
});

async function consumePromiseFive(){
    // try/catch is required with async/await so your app doesn't crash when reject() happens
    try {
        const response = await promiseFive // Pauses here until promiseFive finishes
        console.log(response);
    } catch (error) {
        console.log(error); // Catches the reject() error
    }
}

consumePromiseFive()

// async function getAllUsers(){
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')

//         const data = await response.json()
//         console.log(data);
//     } catch (error) {
//         console.log("E: ", error);
//     }
// }

//getAllUsers()

// 6. REAL-WORLD EXAMPLE (fetch): Gets data from a website URL (fetch automatically returns a Promise)
fetch('https://jsonplaceholder.typicode.com/users')
.then((response) => {
    return response.json() // Converts the raw website reply into readable JavaScript data (also takes time, so it returns a Promise)
})
.then((data) => {
    console.log(data); // Prints the final user profile data
})
.catch((error) => console.log(error)) // Runs if internet is off or the website fails to respond

// promise.all