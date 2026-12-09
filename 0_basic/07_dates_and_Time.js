//Dates // date was a object in JS

let myDate = new Date()
// console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(myDate.toISOString());
// console.log(myDate.toJSON());
// console.log(myDate.toLocaleDateString());
// console.log(myDate.toLocaleString());

//let myCreateDate = new Date(2024 , 0 , 24)  //in JS months starts from 0-11 
// let myCreateDate = new Date(2024 , 0 , 24 , 5, 4) 
// let myCreateDate = new Date("2025-10-15") // if we go with "DD-MM-YYYY" format then month start with '01'
let myCreateDate = new Date("10-15-2026") // in india we fallow "MM-DD-YYYY" or "DD-MM-YYYY"
// console.log(myCreateDate.toLocaleString());

let myTimeStamp = Date.now()
// console.log(myTimeStamp);
// console.log(myCreateDate.getTime());
// console.log(Math.floor(Date.now()/1000)); //here 1000 used for to convert it in miliseconds and also math is used for get in values not in decimal values

let newDate = new Date()
// console.log(newDate);
// console.log(newDate.getMonth());
// console.log(newDate.getDay());

// '${newDate.getDay()} and the time '

newDate.toLocaleString('default', {
    weekday: "long",
    month: "long"
})
console.log(newDate);
