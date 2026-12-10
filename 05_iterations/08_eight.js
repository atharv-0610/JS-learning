// reduce JS
// In JavaScript, reduce() goes through an array one item at a time and combines all the elements into a single final value (like a sum, an object, or a new array).

// test syntax
const array = [1, 2, 3, 4];

// 0 + 1 + 2 + 3 + 4
const initialValue = 0;
const sumWithInitial = array.reduce(
  (accumulator, currentValue) => accumulator + currentValue,
  initialValue,
);

console.log(sumWithInitial);
// Expected output: 10


// another example

const myNums =[1, 2, 3, 4, 5]

const myTotal = myNums.reduce(function(acc, currval) {
   console.log(`acc: ${acc} and currval: ${currval}`);
   
    return acc + currval
}, 0)


// const myTotal = myNums.reduce( (acc, curr) => acc+curr, 0 )


console.log(myTotal);


const shoppingcart = [
    {
        iteamname: "js-course",
        price: 2999
    },
    {
        iteamname: "Ethical hacking",
        price: 89999
    },
    {
        iteamname: "SOC-Fundaentals",
        price: 20000
    },
    {
        iteamname: "data-science",
        price: 8999
    },
]

const pricetopay = shoppingcart.reduce( (acc, iteam) => acc + iteam.price, 0 )
console.log(pricetopay);
