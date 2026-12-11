// 1. CHECKING HIDDEN SETTINGS OF Math.PI:
// Every object property has hidden permission flags (writable, enumerable, configurable).
// For Math.PI, JavaScript locks 'writable: false' at the engine level—that's why Math.PI = 5 fails silently!
const descripter = Object.getOwnPropertyDescriptor(Math, "PI")

// console.log(descripter);

// console.log(Math.PI);
// Math.PI = 5
// console.log(Math.PI);

const chai = {
    name: 'ginger chai',
    price: 250,
    isAvailable: true,

    orderChai: function(){
        console.log("chai nhi bni");
    }
}

// 2. VIEWING PERMISSIONS ON OUR OWN OBJECT:
// Shows the hidden rules for 'name' inside 'chai' (by default, writable, enumerable, and configurable are all true)
console.log(Object.getOwnPropertyDescriptor(chai, "name"));

// 3. CHANGING THOSE HIDDEN PERMISSIONS:
// Lets you lock a property so nobody can edit it (writable: false) or hide it from loops (enumerable: false)
Object.defineProperty(chai, 'name', {
    //writable: false,
    enumerable: true, // If you set this to false, 'name' becomes invisible when looping through 'chai'!
})

console.log(Object.getOwnPropertyDescriptor(chai, "name"));

// 4. LOOPING THROUGH AN OBJECT SAFELY:
// Objects aren't directly loopable like arrays, so Object.entries(chai) turns [key, value] pairs into a list.
for (let [key, value] of Object.entries(chai)) {
    // Skips functions (like orderChai) so only clean data values print out—avoiding messy function code in your output
    if (typeof value !== 'function') {
        
        console.log(`${key} : ${value}`);
    }
}