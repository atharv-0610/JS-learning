
function sayMyName(){
console.log("A");
console.log("T");
console.log("H");
console.log("A");
console.log("R");
console.log("V");
}

//sayMyName()

// // function addTwoNumbers(number1, number2){
//    console.log( number1 + number2);
// }

function addTwoNumbers(number1, number2){
//    let result = number1 + number2
//    return result
return number1 + number2
}


const result = addTwoNumbers(3, 5)

// console.log("Result:", result);


function loginUserMessage(username = "Sam"){    // Sam is a default value 
    if (username === undefined){
        console.log("please enter a username");
        return
        
    }
    return `${username} just logged in`
}

// we can use this also
// ! mark are used to chnage true=false and if value is false=true

// function loginUserMessage(username){
//     if (!username){
//         console.log("please enter a username");
//         return        
//     }
//     return `${username} just logged in`
// }

// console.log(loginUserMessage("Aharv"))

// console.log(loginUserMessage("Atharv")) // override the default value with new data 


function calculateCartPrice(val1, val2, ...num1){  // "..." its a "rest operator" and also known as "spread oprator" classifyies how we gonna use it or implement it
return num1
}

// console.log(calculateCartPrice(200, 400, 500, 2000));

const user = {
    username: "Atharv",
    price: 1788
}

function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`)
}

// handleObject(user)

handleObject({
    username: "Sam",
    price: 899
})

const myNewArray = [200, 400, 100, 600]

function returnSecondValue(getArray){
    return getArray[1]
}

console.log(returnSecondValue(myNewArray));
console.log(returnSecondValue([200, 400, 100, 600]));
