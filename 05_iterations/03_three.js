// for of

// ["", "", ""]
// [{}, {}, {}]

// const arr = [1, 2, 3, 4, 5]

// for (const num of arr) {
//     console.log(num);
    
// }

// const greetings = "Hello Atharv Good Morning"
// for (const greet of greetings) {
//     console.log(`each char is ${greet}`);  
// }

// Maps
// Map is a obejcet holds the Key-Value pairs and remeber the original insertion order of the key
//any value both ojects and primitive values may be used as either key or a value
// dosen't have a duplicaate values , you'll get a unique keys/values

const map = new Map()   
map.set('IN', "India")
map.set('US', "United-States of America")
map.set('FR', "France")

// console.log(map);

for (const [key, value] of map) {
    console.log(key, ':-', value);   
}

const myObject ={  //  
    'game1': 'NFS',
    'game2': 'spiderman'
}
// for (const [key, value] of myObject) {
//     console.log(key, ':-', value);   
// } myObject is not iterate here beccuse of for object there is another synta we use the 
// but the this syntax works with Map 

