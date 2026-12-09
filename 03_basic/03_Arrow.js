const user = {
    username: "atharv",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username}, welcome to website`); // 'this' usedd for to show the current context values
        console.log(this);
        
    }

}

// user.welcomeMessage()
// user.username = "Sam"
// user.welcomeMessage()

console.log(this);

// function chai(){
//     let username = "Atharv"
//     console.log(this.username);
// }
// chai()

// const chai = function () {
//     let username = "Atharv"
//     console.log(this.username);
// }

const chai = () => {
    let username = "Atharv"
    console.log(this.username);
}

// chai()

// arrow unction example 
// const addTwo = (num1 + num2) => {
//     return num1 + num2   // explicite return
// }

// const addTwo = (num1 , num2) =>   num1 + num2  // implecet return
// const addTwo = (num1 , num2) =>   (num1 + num2)

const addTwo = (num1, num2) => ({username: "Atharv"})

console.log(addTwo(3 , 4)); 

const myArray = [2, 5, 3, 7, 8]

// myArray.forEach()
