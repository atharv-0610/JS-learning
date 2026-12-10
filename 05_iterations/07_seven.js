const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// const newNums = myNums.map( (num) => {
//     return num + 10
// } )

//chaining method
// in chaning method wwe can use multiple method at once like chain


const newNums = myNums
                .map((num) => num * 10) // here num * 10 action done 
                .map( (num) => num + 1 ) // here the multipiled numer + 1 is done here 
                .filter( (num) => num >=40 ) // it checks here which number is greater than or equal to the 40 only return that 
                
console.log(newNums);
