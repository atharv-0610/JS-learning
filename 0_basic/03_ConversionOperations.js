let score = "Atharv"
//here when a log is print it's says a number datatype bez we not use ""
// now we ues "33" then its shows string datatype
console.log(typeof score);
console.log(typeof(score)); 

let valueInNumber = Number(score)
console.log(typeof valueInNumber);
console.log(valueInNumber); // its used for to convert it into Number
// when a number and character (44abc) are present then it says NaN(not a Number)
// when we use null then it print 'O'
// when we use undefined valuses so its print 'NaN'
// when we use a boolean valuse so it's print "1 for True" and "0 for False"
// hen we use a string so its print 'NaN'

let isLoggedIn = "Athar"

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn); // used for to convert it in boolean values

// suppose we use 1=> true ; 0 => false
// "" => false
// "Atharv" => true

let someNumber = 44

let stringNumber = String(someNumber)
console.log(stringNumber);
console.log(typeof stringNumber);